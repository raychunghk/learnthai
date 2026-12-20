"use client";

import ToneRulesDrawerContent from "@/app/_components/ToneRulesDrawerContent";
import { useQuizStore } from "@/stores/quizStore";
import { api } from "@/trpc/react";
import {
    AppShell,
    Burger,
    Drawer,
    Group,
    Text,
} from "@mantine/core";
import { useCallback, useEffect, useState } from "react";
import useSound from "use-sound";

export default function QuizPage() {
    const {
        fetchTrigger,
        selectedTone,
        isCorrect,
        correctAnswers,
        totalAttempts,
        showHint,
        incrementFetchTrigger,
        setSelectedTone,
        setIsCorrect,
        incrementScore,
        setShowHint,
        resetQuiz,
    } = useQuizStore();

    const [scoreKey, setScoreKey] = useState(0);
    const [selectedLessonId, setSelectedLessonId] = useState<number | null>(null);
    const [drawerOpened, setDrawerOpened] = useState(false);

    useEffect(() => {
        setScoreKey((prev) => prev + 1);
    }, [totalAttempts]);

    const { data: lessons, isLoading: lessonsLoading } = api.quiz.getAllLessons.useQuery();
    const { data, isLoading, error, refetch } = api.quiz.getRandomItemByLesson.useQuery(
        { lesson_id: selectedLessonId! },
        {
            enabled: !!selectedLessonId,
            refetchOnWindowFocus: false,
        }
    );

    const handleSelectTone = (tone: string) => {
        setSelectedTone(tone);
    };

    const handleCheckAnswer = () => {
        if (selectedTone && data) {
            const isAnswerCorrect = selectedTone === data.tone;
            setIsCorrect(isAnswerCorrect);
            incrementScore(isAnswerCorrect);
        }
    };

    const handleFetchNewItem = () => {
        resetQuiz();
        incrementFetchTrigger();
        refetch();
    };

    const handleShowHint = () => {
        setShowHint(true);
    };

    const getHint = () => {
        if (!data) return "";
        const { consonantClass, vowelLength, endingType } = data;
        return `${consonantClass.charAt(0).toUpperCase() + consonantClass.slice(1)} class consonant + ${vowelLength} vowel + ${endingType} ending = ? tone`;
    };

    const toneOptions = [
        { value: "mid", label: "Mid", color: "bg-teal-500 hover:bg-teal-600" },
        { value: "low", label: "Low", color: "bg-orange-500 hover:bg-orange-600" },
        { value: "high", label: "High", color: "bg-yellow-500 hover:bg-yellow-600" },
        { value: "falling", label: "Falling", color: "bg-red-500 hover:bg-red-600" },
        { value: "rising", label: "Rising", color: "bg-purple-500 hover:bg-purple-600" },
    ];

    // Generate the audio URL
    const audioUrl = data?.symbol
        ? `https://tts.cuddle.bar/${encodeURIComponent(data.symbol)}.mp3?lang=th`
        : "";
    console.log("Audio URL:", audioUrl); // Debug: Check the generated URL

    // Preload the audio to ensure the URL is requested
    useEffect(() => {
        if (!audioUrl) return;

        console.log("Preloading audio:", audioUrl);
        const audio = new Audio(audioUrl);
        audio.preload = "auto";
        audio.crossOrigin = "anonymous"; // Handle potential CORS issues
        audio.load(); // Force the browser to request the audio

        return () => {
            audio.pause();
            audio.src = ""; // Clean up
        };
    }, [audioUrl]);

    // Use useSound to manage audio playback
    const [play, { stop, sound }] = useSound(audioUrl, {
        html5: true,
        format: ["mp3"],
        loop: false,
        volume: 1.0,
        rate: 1.0,
        onplay: () => {
            console.log("Audio is playing"); // Debug: Confirm play function fires
            setIsPlaying(true);
        },
        onend: () => {
            console.log("Audio ended"); // Debug: Confirm audio ends
            setIsPlaying(false);
        },
        onpause: () => {
            console.log("Audio paused"); // Debug: Confirm audio pauses
            setIsPlaying(false);
        },
        onerror: (error: any) => {
            console.log("Audio error:", error); // Debug: Log any errors
            setIsPlaying(false);
        },
    });

    // State to track if audio is playing
    const [isPlaying, setIsPlaying] = useState(false);

    // Debug: Log when sound object changes
    useEffect(() => {
        console.log("Sound object:", sound);
    }, [sound]);

    // Handle play button click
    const onClickPlay = useCallback(() => {
        console.log("Play button clicked"); // Debug: Confirm button click
        if (isPlaying) {
            console.log("Stopping audio");
            stop();
            setIsPlaying(false);
        } else if (audioUrl) {
            console.log("Playing audio");
            play();
        } else {
            console.log("No audio URL available");
        }
    }, [play, stop, isPlaying, audioUrl]);

    return (
        <AppShell
            header={{
                height: 60,
            }}
            padding="md"
            styles={{
                main: { background: "linear-gradient(to bottom right, #E0F7FA, #C5CAE9)" },
            }}
        >
            {/* Header with Title and Hamburger Button */}
            <AppShell.Header>
                <Group h="100%" px="md" align="center">
                    <Burger
                        opened={drawerOpened}
                        onClick={() => setDrawerOpened((o) => !o)}
                        size="sm"
                        color="gray.6"
                        mr="xl"
                    />
                    <Text size="xl" fw={700} c="indigo">
                        Thai Tone Snap
                    </Text>
                </Group>
            </AppShell.Header>

            {/* Drawer for Tone Rules */}
            <Drawer
                opened={drawerOpened}
                onClose={() => setDrawerOpened(false)}
                title={<Text size="lg" fw={600} c="indigo">Tone Rules</Text>}
                padding="md"
                size="md"
            >
                <ToneRulesDrawerContent />
            </Drawer>

            {/* Main Content */}
            <AppShell.Main>
                <div className="flex flex-col items-center justify-center">
                    {/* Lesson Selector */}
                    <div className="mb-6 w-full max-w-lg">
                        <label className="block text-lg font-semibold text-indigo-700 mb-2">Select Lesson:</label>
                        {lessonsLoading ? (
                            <p>Loading lessons...</p>
                        ) : (
                            <select
                                value={selectedLessonId ?? ""}
                                onChange={(e) => setSelectedLessonId(Number(e.target.value) || null)}
                                className="w-full p-2 border border-gray-300 rounded-lg"
                            >
                                <option value="">Choose a lesson</option>
                                {lessons?.map((lesson) => (
                                    <option key={lesson.id} value={lesson.id}>
                                        {lesson.name}
                                    </option>
                                ))}
                            </select>
                        )}
                    </div>

                    {/* Game Area */}
                    {selectedLessonId && (
                        <div id="game-area" className="bg-white shadow-lg p-6 w-full max-w-lg rounded-xl">
                            {isLoading && <p className="text-lg text-gray-600 text-center">Loading...</p>}
                            {error && (
                                <p className="text-lg text-red-500 text-center">
                                    Error: {error.message || "Failed to fetch syllable"}
                                </p>
                            )}
                            {data && !isLoading && !error && (
                                <div className="text-center min-h-[380px] flex flex-col justify-between">
                                    <div key={scoreKey} className="mb-4 px-4 py-2 bg-indigo-100 text-indigo-800 rounded-lg shadow-sm animate-pulse-score">
                                        <p className="text-xl font-bold">Correct: {correctAnswers}/{totalAttempts}</p>
                                    </div>
                                    <div className="flex items-center justify-center mb-2">
                                        <p className="text-6xl font-bold animate-fade-in" id="symbol">
                                            {data.symbol}
                                        </p>
                                        <button
                                            onClick={onClickPlay}
                                            className="ml-4 px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                                            title={`Play ${data.symbol}`}
                                        >
                                            {isPlaying ? "⏸️" : "▶️"}
                                        </button>
                                    </div>
                                    {data.word && (
                                        <p className="text-lg text-gray-600 mb-4">
                                            From: {data.word.symbol}
                                        </p>
                                    )}
                                    <div className="mb-4 h-16 sm:h-10 md:h-14 flex flex-col justify-center">
                                        {isCorrect === null && !showHint ? (
                                            <button
                                                onClick={handleShowHint}
                                                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                                            >
                                                Show Hint
                                            </button>
                                        ) : showHint ? (
                                            <p className="text-lg sm:text-base text-gray-600">{getHint()}</p>
                                        ) : (
                                            <div className="h-16 sm:h-10 md:h-14" />
                                        )}
                                    </div>
                                    <div className="mb-4 h-32 sm:h-24 md:h-28 flex flex-col justify-center">
                                        {isCorrect === null ? (
                                            <>
                                                <p className="text-lg text-gray-700 mb-2">Select the tone:</p>
                                                <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-3">
                                                    {toneOptions.map((tone) => (
                                                        <button
                                                            key={tone.value}
                                                            onClick={() => handleSelectTone(tone.value)}
                                                            className={`px-4 py-2 rounded-lg font-medium text-white transition-colors ${selectedTone === tone.value ? tone.color.replace("hover:", "") : tone.color
                                                                }`}
                                                        >
                                                            {tone.label}
                                                        </button>
                                                    ))}
                                                </div>
                                            </>
                                        ) : (
                                            <div className="h-32 sm:h-24 md:h-28" />
                                        )}
                                    </div>
                                    <div className="mt-4 space-y-2">
                                        <div className="h-12 flex justify-center items-center">
                                            {selectedTone && isCorrect === null ? (
                                                <button
                                                    onClick={handleCheckAnswer}
                                                    className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors"
                                                >
                                                    Check Answer
                                                </button>
                                            ) : isCorrect !== null ? (
                                                <button
                                                    onClick={handleFetchNewItem}
                                                    disabled={isLoading}
                                                    id="fetch-item"
                                                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:bg-gray-400"
                                                >
                                                    {isLoading ? "Fetching..." : "Next"}
                                                </button>
                                            ) : (
                                                <div className="h-12" />
                                            )}
                                        </div>
                                        <div className="h-6">
                                            {isCorrect !== null && (
                                                <p className={`text-lg font-medium ${isCorrect ? "text-indigo-600" : "text-red-500"}`}>
                                                    {isCorrect ? "Correct!" : `Incorrect. The correct tone is ${data.tone}.`}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </AppShell.Main>
        </AppShell>
    );
}