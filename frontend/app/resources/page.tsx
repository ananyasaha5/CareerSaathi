"use client";
import Link from "next/link";
import React, { useState } from "react";
import ChatWindow from "@/components/Chat/ChatWindow";

const navigationItems = [
    { id: 1, label: "Skill Mapping\nOverview", href: "/resources/skill-mapping-overview" },
    { id: 2, label: "Friends and\nCo-hort", href: "/resources/friends-cohort" },
    { id: 3, label: "Challenges", href: "/resources/challenges" },
    { id: 4, label: "Classes", href: "/resources/classes" },
    { id: 5, label: "Leaderboard", href: "/resources/leaderboard" },
    { id: 6, label: "Ask AI", href: "/resources/ask-ai" },
    { id: 7, label: "Settings", href: "/resources/settings" },
];

const leaderboard = [
    { name: "Isha", points: 1420, rank: 1 },
    { name: "Rohan", points: 1330, rank: 2 },
    { name: "Aarav (You)", points: 1285, rank: 3 },
];

const coHortActivity = [
    { name: "Aarav (You)", activity: "Start your Co-hort journey", action: "Start", style: "bg-yellow-300 text-gray-900 font-bold" },
    { name: "Isha", activity: "Completed Python Basics", action: "+120 pts", style: "bg-green-300 text-gray-900 font-semibold" },
    { name: "Rohan", activity: "Shared resume for review", action: "2 comments", style: "bg-green-200 text-gray-900 font-semibold" },
    { name: "Sara", activity: "Joined SQL Sprint", action: "Same class", style: "bg-green-100 text-gray-900 font-semibold" },
];

export default function Dashboard() {
    const [activeId, setActiveId] = useState(1);

    return (
        <div className="min-h-screen font-sans bg-gradient-to-r from-[#240452] to-[#2359a6] text-white">
            <div className="border-2 border-blue-500 m-4 rounded-lg overflow-hidden">
                {/* Top Bar + Header */}
                <header className="flex justify-between items-center px-8 pt-6 pb-3 bg-transparent">
                    <span className="font-bold text-2xl text-[#E7DF64] tracking-wide">Career Saathi</span>
                    <nav className="flex items-center gap-7">
                        <Link href="/resources" className="text-white text-base hover:text-yellow-300 transition-colors">Resources</Link>
                        <a href="#" className="text-white text-base hover:text-yellow-300 transition-colors">Join us</a>
                        <a href="#" className="text-white text-base hover:text-yellow-300 transition-colors">Newsletters</a>
                        <Link href="/edit-profile" className="bg-white text-gray-900 rounded-lg px-5 py-2 font-medium hover:bg-pink-400 transition-colors">
                            Edit Profile
                        </Link>
                    </nav>
                </header>

                <div className="flex">
                    {/* Sidebar */}
                    <aside className="w-60 bg-[#473369cc] h-[700px] rounded-l-lg py-10 px-5 flex flex-col gap-3">
                        {navigationItems.map((item, idx) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveId(item.id)}
                                className={`block text-left py-2 px-4 rounded-lg font-semibold 
                  ${activeId === item.id ? "bg-[#6b5ebdcc] text-white" : "hover:bg-[#37366b] text-[#dde8ff]"}
                `}
                            >
                                {item.label}
                            </button>

                        ))}
                    </aside>



                    {/* Main Content */}
                    <main className="flex-1 py-8 px-8 overflow-auto">
                        {/* Greeting and Header */}
                        <div className="flex items-center gap-5 mb-2">
                            <h2 className="text-2xl font-bold">Hi, <span className="text-[#7acfff]">Aarav</span></h2>
                            <h1 className="text-2xl md:text-3xl font-extrabold tracking-wide uppercase ml-4">Your Personalized Dashboard</h1>
                        </div>
                        {activeId === 6 ? (
                            // Show ChatWindow only when "Ask AI" is active
                            <section className="mt-8 max-w-xl">
                                <h2 className="text-2xl font-bold mb-4">Career Saathi AI Chatbot</h2>
                                <ChatWindow />
                            </section>
                        ) : (
                            // Otherwise show your other content here (Sample: Leaderboard, Skill sprint etc.)
                            <>
                                <div className="flex gap-5 mt-4">
                                    {/* AI Path */}
                                    <section className="bg-[#6b5ebdcc] p-6 rounded-xl w-full max-w-xs flex flex-col gap-2 shadow-lg">
                                        <h3 className="font-bold text-lg mb-2">Your AI Path</h3>
                                        <div>
                                            <span className="mr-1">Recommended role:</span>
                                            <span className="font-bold">Data Analyst</span>
                                            <span className="inline-block ml-2 px-3 py-1 bg-yellow-300 rounded-full text-gray-900 font-bold text-sm">High fit</span>
                                        </div>
                                        <div className="mt-2">
                                            <span className="font-bold">Skill Sprint:</span> SQL Foundations
                                            <div className="text-xs mt-1">56% complete + 3 tasks due this week</div>
                                        </div>
                                        <button className="mt-3 px-7 py-2 bg-yellow-300 text-gray-900 rounded-full font-semibold hover:bg-yellow-400 shadow transition">
                                            Continue Sprint
                                        </button>
                                        <div className="text-xs text-[#dde8ff] mt-2">See alternatives..</div>
                                    </section>
                                    {/* Co-hort Activity */}
                                    <section className="bg-[#6b5ebdcc] p-6 rounded-xl w-full max-w-xs flex flex-col gap-2 shadow-lg">
                                        <h3 className="font-bold text-lg mb-2">Co-hort Activity</h3>
                                        {coHortActivity.map(act => (
                                            <div key={act.name} className="flex justify-between items-center my-1">
                                                <div className="font-semibold">{act.name}</div>
                                                <div className={`ml-4 px-3 py-1 rounded-full text-sm ${act.style}`}>
                                                    {act.action}
                                                </div>
                                            </div>
                                        ))}
                                    </section>
                                    {/* Leaderboard */}
                                    <section className="bg-[#6b5ebdcc] p-6 rounded-xl w-full max-w-xs flex flex-col gap-2 shadow-lg">
                                        <h3 className="font-bold text-lg mb-2">Leaderboard</h3>
                                        {leaderboard.map(lb => (
                                            <div key={lb.rank} className="flex items-center justify-between py-1 border-b border-[#37366b] last:border-none">
                                                <span className="font-semibold">{lb.rank}. {lb.name}</span>
                                                <span className="font-medium">{lb.points} pts</span>
                                                <span className="ml-2 text-xs text-[#ad9dfe] font-semibold">RANK {lb.rank}</span>
                                            </div>
                                        ))}
                                        <div className="text-xs text-[#dedcfb] mt-2">Find more people in the leaderboard...</div>
                                    </section>
                                </div>
                            </>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
}
