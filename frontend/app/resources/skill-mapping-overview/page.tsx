"use client";
import React, { useState } from 'react';
import Link from "next/link";

export default function Page() {
    const [searchQuery, setSearchQuery] = useState("");

    const skillsData = [
        { name: "SQL", progress: 62, remaining: "38% left" },
        { name: "Python", progress: 26, remaining: "74% left" },
        { name: "Data Visualization", progress: 42, remaining: "58% left" },
        { name: "Statistics", progress: 19, remaining: "81% left" },
    ];

    const recommendedCareers = [
        "Data Analyst",
        "Product Manager",
        "Web Developer",
    ];

    const overviewStats = [
        { label: "Overall readiness:", value: "72%", bgColor: "bg-[#f4ecec]" },
        { label: "Skills improving:", value: "5", bgColor: "bg-[#f4ecec]" },
        { label: "Gaps identified:", value: "2", bgColor: "bg-[#f4ebeb]" },
    ];

    const handleSearchChange = (e) => setSearchQuery(e.target.value);
    const handleSearchSubmit = (e) => e.preventDefault();
    const handleGeneratePlan = () => {};
    const handleCareerSearch = () => {};

    return (
        <div className="min-h-screen p-10 bg-gradient-to-r from-[#240452] to-[#2359a6] text-white font-sans">
            <header className="mb-8 flex justify-between items-center">
                <h1 className="text-4xl font-bold">Skill Mapping Overview</h1>
                <Link
                    href="/resources"
                    className="bg-white text-gray-900 px-5 py-2 rounded-lg font-semibold hover:bg-pink-400 transition"
                >
                    Back to Resources
                </Link>
            </header>

            <form
                onSubmit={handleSearchSubmit}
                className="mb-6"
            >
                <input
                    type="text"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    placeholder="Search skills or topics..."
                    className="w-full max-w-3xl py-3 px-6 rounded-full bg-[#37366b] text-white outline-none"
                />
            </form>

            <section className="mb-12 max-w-4xl mx-auto bg-[#453369cc] rounded-xl p-8 shadow-lg">
                <h2 className="text-2xl font-semibold mb-6">Your Skill Landscape</h2>
                <div className="space-y-8">
                    {skillsData.map((skill) => (
                        <div key={skill.name} className="relative h-16 flex items-center">
                            <div className="w-40 font-semibold text-lg">{skill.name}</div>
                            <div className="flex-1 h-10 bg-[#c6bbbb] rounded-full opacity-50 mr-6 relative">
                                <div
                                    className="h-full rounded-full bg-[#acf483]"
                                    style={{ width: `${skill.progress}%` }}
                                />
                            </div>
                            <div className="w-32 text-[#620d0d] font-semibold">{skill.remaining}</div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="max-w-2xl mx-auto bg-[#453369cc] rounded-xl p-8 shadow-lg">
                <h2 className="text-2xl font-semibold mb-6">Recommended Careers</h2>
                <ul className="list-disc ml-6 space-y-2 text-lg">
                    {recommendedCareers.map((career) => (
                        <li key={career}>{career}</li>
                    ))}
                </ul>
                <button
                    onClick={handleCareerSearch}
                    className="mt-6 w-full py-3 rounded-full bg-[#acdaef] text-black font-semibold hover:bg-[#90b4d8] transition"
                >
                    Search
                </button>
            </section>
        </div>
    );
}
