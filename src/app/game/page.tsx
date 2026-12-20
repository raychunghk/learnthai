'use client';

import { api } from '@/trpc/react';
import { useEffect, useState } from 'react';

export default function Game() {
    const { data: thaiSets, isLoading, error } = api.thai.getAllSets.useQuery();
    const [selectedSet, setSelectedSet] = useState<any[]>([]);
    const [currentSetLabel, setCurrentSetLabel] = useState<string>('');
    const [pronunciationCards, setPronunciationCards] = useState<any[]>([]);
    const [symbolCards, setSymbolCards] = useState<any[]>([]);
    const [flippedStatesPronunciation, setFlippedStatesPronunciation] = useState<boolean[]>([]);
    const [flippedStatesSymbol, setFlippedStatesSymbol] = useState<boolean[]>([]);
    const [matchedStatesPronunciation, setMatchedStatesPronunciation] = useState<boolean[]>([]);
    const [matchedStatesSymbol, setMatchedStatesSymbol] = useState<boolean[]>([]);
    const [matchesFound, setMatchesFound] = useState(0);
    const [feedback, setFeedback] = useState('');
    const [gameState, setGameState] = useState<'home' | 'study' | 'game'>('home');
    const [flippedIndices, setFlippedIndices] = useState<{ row: 'pronunciation' | 'symbol'; index: number }[]>([]);
    const [showTryAgain, setShowTryAgain] = useState(false);
    const [gameFinished, setGameFinished] = useState(false);
    const totalMatches = selectedSet.length;

    const playAudio = (word: string) => {
        const audio = new Audio(`https://tts.cuddle.bar/${word}.mp3?lang=th`);
        audio.play();
    };

    const createStudyList = (set: any[]) => {
        return set.map(item => {
            const examplesText = item.examples.map((ex: { thai: string; translation: string }) => `${ex.thai} - ${ex.translation}`).join(', ');
            return (
                <li key={item.id}>
                    {item.symbol} - {item.pronunciation}/{item.ipa}, {item.mnemonic} (e.g., {examplesText}) {item.emoji}.{' '}
                    <button onClick={() => playAudio(item.symbol)}>Play</button>
                </li>
            );
        });
    };

    const createCardElement = (card: any, index: number, row: 'pronunciation' | 'symbol', isFlipped: boolean, onClick: () => void, isMatched: boolean) => {
        const pronunciation = card?.pronunciation || '';
        const lengthIndicator = pronunciation.toLowerCase().includes('(short)') ? 'short'
            : pronunciation.toLowerCase().includes('(long)') ? 'long'
                : '';
        return (
            <div
                key={`${row}-${index}`}
                className={`card ${isFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''}`}
                data-id={card?.id || index}
                data-example={card?.examples?.[0]?.thai || ''}
                onClick={onClick}
            >
                <div className="front">?</div>
                <div className="back">
                    {card?.type === 'symbol' ? (
                        <span className="thai-symbol">{card?.content || ''}</span>
                    ) : (
                        <>
                            <span className="pronunciation">{pronunciation} /<span className="ipa">{card?.ipa || ''}</span></span>
                            <br />
                            <small className="length-indicator">{lengthIndicator}</small>
                        </>
                    )}
                </div>
            </div>
        );
    };

    const shuffle = (array: any[]) => {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    };

    const playMatchSound = () => {
        const audio = new Audio('https://www.soundjay.com/buttons/beep-01a.mp3');
        audio.play().catch(() => console.log('Audio failed to play'));
    };

    const addGlowEffect = (index1: { row: 'pronunciation' | 'symbol'; index: number }, index2: { row: 'pronunciation' | 'symbol'; index: number }) => {
        const card1 = document.querySelector(`[data-id="${index1.row === 'pronunciation' ? pronunciationCards[index1.index]?.id : symbolCards[index1.index]?.id}"]`);
        const card2 = document.querySelector(`[data-id="${index2.row === 'pronunciation' ? pronunciationCards[index2.index]?.id : symbolCards[index2.index]?.id}"]`);
        if (card1 && card2) {
            card1.classList.add('glow');
            card2.classList.add('glow');
            setTimeout(() => {
                card1.classList.remove('glow');
                card2.classList.remove('glow');
            }, 1000);
        }
    };

    const checkForMatch = () => {
        const [flipped1, flipped2] = flippedIndices;
        if (!flipped1 || !flipped2) {
            return; // or handle the case (e.g., return early, throw an error)
        }
        const card1 = flipped1.row === 'pronunciation' ? pronunciationCards[flipped1.index] : symbolCards[flipped1.index];
        const card2 = flipped2.row === 'pronunciation' ? pronunciationCards[flipped2.index] : symbolCards[flipped2.index];
        // Re
        // Find the corresponding items in selectedSet to get their pronunciation
        const item1 = selectedSet.find(d => d.id === card1.id);
        const item2 = selectedSet.find(d => d.id === card2.id);

        // Compare pronunciations instead of IDs
        if (item1?.pronunciation === item2?.pronunciation) {
            setMatchesFound(matchesFound + 1);

            // Mark both cards as matched
            if (flipped1.row === 'pronunciation') {
                const newMatchedStatesPronunciation = [...matchedStatesPronunciation];
                newMatchedStatesPronunciation[flipped1.index] = true;
                setMatchedStatesPronunciation(newMatchedStatesPronunciation);
            } else {
                const newMatchedStatesSymbol = [...matchedStatesSymbol];
                newMatchedStatesSymbol[flipped1.index] = true;
                setMatchedStatesSymbol(newMatchedStatesSymbol);
            }
            if (flipped2.row === 'pronunciation') {
                const newMatchedStatesPronunciation = [...matchedStatesPronunciation];
                newMatchedStatesPronunciation[flipped2.index] = true;
                setMatchedStatesPronunciation(newMatchedStatesPronunciation);
            } else {
                const newMatchedStatesSymbol = [...matchedStatesSymbol];
                newMatchedStatesSymbol[flipped2.index] = true;
                setMatchedStatesSymbol(newMatchedStatesSymbol);
            }

            // Use item1 for feedback (since pronunciations match, either item works)
            const examplesText = item1?.examples
                ?.map((ex: { thai: string; translation: string; emoji: string }) => (
                    `<span class="thai">${ex.thai}</span> (<span class="translation">${ex.translation}</span>) <span class="emoji">${ex.emoji}</span>`
                ))
                .join(', ') || '';
            setFeedback(
                `Great job! '${item1?.symbol}' matches '${item2?.symbol}' with pronunciation '${item1?.pronunciation}', as in (${examplesText}). ${item1?.mnemonic}`
            );
            playAudio(item1?.symbol || '');
            playMatchSound();
            addGlowEffect(flipped1, flipped2);

            if (matchesFound + 1 === totalMatches) {
                setTimeout(() => {
                    setGameFinished(true);
                }, 3000);
            }
        } else {
            setFeedback('Try again!');
            setShowTryAgain(true);
            setTimeout(() => {
                if (flipped1.row === 'pronunciation') {
                    const newFlippedStatesPronunciation = [...flippedStatesPronunciation];
                    newFlippedStatesPronunciation[flipped1.index] = false;
                    setFlippedStatesPronunciation(newFlippedStatesPronunciation);
                } else {
                    const newFlippedStatesSymbol = [...flippedStatesSymbol];
                    newFlippedStatesSymbol[flipped1.index] = false;
                    setFlippedStatesSymbol(newFlippedStatesSymbol);
                }
                if (flipped2.row === 'pronunciation') {
                    const newFlippedStatesPronunciation = [...flippedStatesPronunciation];
                    newFlippedStatesPronunciation[flipped2.index] = false;
                    setFlippedStatesPronunciation(newFlippedStatesPronunciation);
                } else {
                    const newFlippedStatesSymbol = [...flippedStatesSymbol];
                    newFlippedStatesSymbol[flipped2.index] = false;
                    setFlippedStatesSymbol(newFlippedStatesSymbol);
                }
                setFlippedIndices([]);
                setShowTryAgain(false);
            }, 1000);
        }
        setFlippedIndices([]);
    };

    const resetGame = () => {
        startGame({ items: selectedSet, label: currentSetLabel });
        setShowTryAgain(false);
        setGameFinished(false);
    };

    const startGame = (setData: any) => {
        setSelectedSet(setData.items);
        setCurrentSetLabel(setData.label);
        setMatchesFound(0);
        const numPairs = setData.items.length;
        setFlippedStatesPronunciation(new Array(numPairs).fill(false));
        setFlippedStatesSymbol(new Array(numPairs).fill(false));
        setMatchedStatesPronunciation(new Array(numPairs).fill(false));
        setMatchedStatesSymbol(new Array(numPairs).fill(false));
        setFeedback('');
        setGameState('game');
        setGameFinished(false);
        const pronunciations: any[] = [];
        const symbols: any[] = [];
        setData.items.forEach((item: any) => {
            if (item.pronunciation && item.symbol) {
                pronunciations.push({
                    id: item.id,
                    pronunciation: item.pronunciation,
                    type: 'pronunciation',
                    examples: item.examples,
                    ipa: item.ipa,
                });
                symbols.push({
                    id: item.id,
                    content: item.symbol,
                    type: 'symbol',
                    examples: item.examples,
                });
            } else {
                console.warn('Missing pronunciation or symbol for item:', item);
            }
        });
        setPronunciationCards(shuffle(pronunciations));
        setSymbolCards(shuffle(symbols));
    };

    const handleCardClick = (row: 'pronunciation' | 'symbol', index: number) => {
        const flippedStates = row === 'pronunciation' ? flippedStatesPronunciation : flippedStatesSymbol;
        const matchedStates = row === 'pronunciation' ? matchedStatesPronunciation : matchedStatesSymbol;

        // Rule: Cannot flip a pronunciation card (second row) unless a symbol card (first row) is flipped first
        if (row === 'pronunciation' && flippedIndices.length === 0) {
            setFeedback('Please flip a Thai alphabet card first!');
            return;
        }

        if (
            flippedIndices.length < 2 &&
            !flippedStates[index] &&
            !matchedStates[index] &&
            !flippedIndices.some(fi => fi.row === row && fi.index === index)
        ) {
            if (row === 'pronunciation') {
                const newFlippedStatesPronunciation = [...flippedStatesPronunciation];
                newFlippedStatesPronunciation[index] = true;
                setFlippedStatesPronunciation(newFlippedStatesPronunciation);
            } else {
                const newFlippedStatesSymbol = [...flippedStatesSymbol];
                newFlippedStatesSymbol[index] = true;
                setFlippedStatesSymbol(newFlippedStatesSymbol);
            }
            setFlippedIndices([...flippedIndices, { row, index }]);
            playAudio((row === 'pronunciation' ? pronunciationCards[index]?.examples?.[0]?.thai : symbolCards[index]?.examples?.[0]?.thai) || '');
            setFeedback('');
            if (flippedIndices.length === 1) {
                setTimeout(checkForMatch, 1000);
            }
        }
    };

    useEffect(() => {
        if (flippedIndices.length === 2) {
            checkForMatch();
        }
    }, [flippedIndices]);

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;
    if (!thaiSets) return <div>No data available</div>;

    return (
        <div>
            <h1>Thai Diphthongs Matching Game</h1>
            {gameState === 'home' && (
                <div>
                    <div id="instructions">
                        <p>Select a set to learn and play the matching game.</p>
                    </div>
                    <div id="set-selection">
                        {thaiSets.map((set) => (
                            <button key={set.id} onClick={() => startGame(set)}>
                                {set.label}
                            </button>
                        ))}
                        <button onClick={() => setGameState('study')}>Study Mode</button>
                    </div>
                </div>
            )}
            {gameState === 'study' && (
                <div id="study-mode">
                    <h2>Study Mode</h2>
                    <ul>{createStudyList(selectedSet)}</ul>
                    <button onClick={() => setGameState('home')}>Close</button>
                </div>
            )}
            {gameState === 'game' && (
                <div>
                    <h2>Current Set: {currentSetLabel}</h2>
                    <div
                        id="game-grid"
                        style={{
                            display: 'grid',
                            gridTemplateRows: '150px 150px',
                            gridTemplateColumns: `repeat(${totalMatches}, 150px)`,
                            gap: '15px',
                            justifyContent: 'center',
                        }}
                    >
                        {/* First row: Symbol cards (Thai alphabet) */}
                        {symbolCards.map((card, index) =>
                            createCardElement(
                                card,
                                index,
                                'symbol',
                                flippedStatesSymbol[index] || false,
                                () => handleCardClick('symbol', index),
                                matchedStatesSymbol[index] || false
                            )
                        )}
                        {/* Second row: Pronunciation cards */}
                        {pronunciationCards.map((card, index) =>
                            createCardElement(
                                card,
                                index,
                                'pronunciation',
                                flippedStatesPronunciation[index] || false,
                                () => handleCardClick('pronunciation', index),
                                matchedStatesPronunciation[index] || false
                            )
                        )}
                    </div>
                    <div id="progress">Matches found: {matchesFound}/{totalMatches}</div>
                    <div
                        id="feedback"
                        style={{ color: feedback.includes('Try') ? 'red' : 'green' }}
                        dangerouslySetInnerHTML={{ __html: feedback }}
                    />
                    <div>
                        {showTryAgain && (
                            <button onClick={resetGame}>Try Again</button>
                        )}
                        <button onClick={() => setGameState('home')}>Back to Home</button>
                    </div>
                    {gameFinished && (
                        <div id="summary">
                            <h2>Congratulations! You found all matches.</h2>
                            <p>Here are the sounds you learned:</p>
                            <ul>{createStudyList(selectedSet)}</ul>
                            <button onClick={resetGame}>Try Again</button>
                            <button onClick={() => setGameState('home')}>Back to Home Screen</button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}