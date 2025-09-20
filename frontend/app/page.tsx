import React from 'react';
import Link from "next/link";

const pillCardData = [
    "Built with leading educators and career experts.",
    "From confusion to clarity – start today.",
    "90% of students discover at least 3 career paths they hadn't considered before.",
    "Over 10,000 students guided successfully.",
];

export default function Home() {
    return (
        <div className="min-h-screen font-sans bg-gradient-to-r from-[#240452] to-[#2359a6] text-white overflow-hidden">

            {/* Header */}
            <header className="flex justify-between items-center px-12 pt-8">
                <span className="font-bold text-3xl text-[#E7DF64] tracking-wide">Career Saathi</span>
                <nav className="flex items-center gap-7">

                    {/* Correct Link to resources */}
                    <Link href="/resources" className="text-white text-base hover:text-yellow-300 transition-colors">
                        Resources
                    </Link>

                    {/* Correct Link to Login */}
                    <Link href="/auth/login" className="text-white text-base hover:text-yellow-300 transition-colors">
                        Login
                    </Link>

                    <a href="#" className="text-white text-base hover:text-yellow-300 transition-colors">Join us</a>
                    <a href="#" className="text-white text-base hover:text-yellow-300 transition-colors">Newsletters</a>

                    {/* Edit profile button */}
                    <Link
                        href="/edit-profile"
                        className="ml-6 bg-white text-gray-800 rounded-lg px-5 py-2 font-medium hover:bg-pink-400 transition-colors"
                    >
                        Edit Profile
                    </Link>

                </nav>
            </header>

            {/* Main Hero Section */}
            <main className="flex flex-col items-center justify-center mt-12 text-center px-4">
                <h1 className="text-5xl font-bold mb-2">Discover the career made for you.</h1>
                <p className="text-lg text-[#dde8ff] mb-4">
                    AI-driven insights to match your skills, interests, and goals.
                </p>
                <button className="mt-4 bg-[#ad9dfe] text-gray-800 font-semibold rounded-full px-12 py-4 text-xl shadow-md hover:bg-[#d4c0ff] transition-colors">
                    Let's begin!
                </button>
                <div className="mt-3 text-[#dde8ff] text-lg">
                    <Link href="/auth/login" className="mr-3 cursor-pointer hover:text-[#d4c0ff]">Log in</Link>|
                    <Link href="/auth/signup" className="ml-3 cursor-pointer hover:text-[#d4c0ff]">Sign Up</Link>
                </div>
            </main>

            {/* Pills Section */}
            <section className="flex justify-center gap-8 flex-wrap mt-16 px-4">

                {/* Left Pills */}
                <div className="flex flex-col gap-16 items-end flex-1 min-w-[300px] max-w-[520px]">
                    <div className="bg-[#453369cc] rounded-xl p-5 text-left">{pillCardData[0]}</div>
                    <div className="bg-[#453369cc] rounded-xl p-5 text-left">{pillCardData[2]}</div>
                </div>

                {/* Right Pills */}
                <div className="flex flex-col gap-16 items-start flex-1 min-w-[300px] max-w-[520px]">
                    <div className="bg-[#453369cc] rounded-xl p-5 text-left">{pillCardData[1]}</div>
                    <div className="bg-[#453369cc] rounded-xl p-5 text-left">{pillCardData[3]}</div>
                </div>

            </section>
        </div>
    );
}

