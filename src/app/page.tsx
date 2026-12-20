"use client";

import Link from "next/link";

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 flex flex-col items-center justify-center p-6">
            {/* Hero Section */}
            <h1 className="text-5xl md:text-6xl font-extrabold text-indigo-900 mb-4 text-center">
                Welcome to Thai Tone Snap
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 text-center max-w-2xl">
                Master Thai tones with a fun, interactive game. Learn fast, practice smart, and snap those tones like a pro!
            </p>

            {/* Call to Action */}
            <Link href="/game/snap">
                <button className="px-8 py-4 bg-indigo-600 text-white text-lg font-semibold rounded-full shadow-lg hover:bg-indigo-700 transition-colors">
                    Play Now
                </button>
            </Link>

            {/* Features Section */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
                <div className="bg-white p-6 rounded-xl shadow-md text-center">
                    <h3 className="text-xl font-semibold text-indigo-800 mb-2">Interactive Learning</h3>
                    <p className="text-gray-600">Guess tones and get instant feedback.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md text-center">
                    <h3 className="text-xl font-semibold text-indigo-800 mb-2">Audio Support</h3>
                    <p className="text-gray-600">Hear syllables with native pronunciation.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md text-center">
                    <h3 className="text-xl font-semibold text-indigo-800 mb-2">Tone Hints</h3>
                    <p className="text-gray-600">Learn rules with dynamic hints.</p>
                </div>
            </div>

            {/* Footer */}
            <footer className="mt-12 text-gray-500 text-sm">
                © 2025 Thai Tone Snap. Built with ❤️ by Raygor.
            </footer>
        </div>
    );
}