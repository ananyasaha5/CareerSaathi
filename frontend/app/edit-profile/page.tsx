"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function EditProfilePage() {
    const [profile, setProfile] = useState({
        name: "",
        email: "",
        phone: "",
        skills: "",
        interests: "",
        experience: "",
        education: "",
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setProfile(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Profile updated:", profile);
        // Here you would send data to your backend
        alert("Profile updated successfully!");
    };

    return (
        <div className="min-h-screen bg-gradient-to-r from-[#240452] to-[#2359a6] text-white font-sans">
            {/* Header */}
            <header className="flex justify-between items-center px-12 pt-8">
                <span className="text-[#E7DF64] font-bold text-3xl tracking-widest">Career Saathi</span>
                <nav className="flex items-center gap-7 text-white text-base">
                    <Link href="/" className="hover:text-yellow-300 transition">← Back to Home</Link>
                </nav>
            </header>

            {/* Edit Profile Form */}
            <main className="max-w-4xl mx-auto px-6 py-12">
                <h1 className="text-4xl font-extrabold text-center mb-8">Edit Your Profile</h1>

                <form onSubmit={handleSubmit} className="bg-[#453369cc] rounded-xl p-8 shadow-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <div>
                            <label className="block text-sm font-medium mb-2">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={profile.name}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 rounded-lg bg-[#2a1a5e] text-white border border-purple-300 focus:border-purple-500 focus:outline-none"
                                placeholder="Enter your full name"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={profile.email}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 rounded-lg bg-[#2a1a5e] text-white border border-purple-300 focus:border-purple-500 focus:outline-none"
                                placeholder="Enter your email"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                value={profile.phone}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 rounded-lg bg-[#2a1a5e] text-white border border-purple-300 focus:border-purple-500 focus:outline-none"
                                placeholder="Enter your phone number"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Education</label>
                            <input
                                type="text"
                                name="education"
                                value={profile.education}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 rounded-lg bg-[#2a1a5e] text-white border border-purple-300 focus:border-purple-500 focus:outline-none"
                                placeholder="e.g., BTech CSE, IILM University"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium mb-2">Skills</label>
                            <textarea
                                name="skills"
                                value={profile.skills}
                                onChange={handleInputChange}
                                rows={3}
                                className="w-full px-4 py-3 rounded-lg bg-[#2a1a5e] text-white border border-purple-300 focus:border-purple-500 focus:outline-none"
                                placeholder="e.g., Python, JavaScript, Data Science, Machine Learning"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium mb-2">Career Interests</label>
                            <textarea
                                name="interests"
                                value={profile.interests}
                                onChange={handleInputChange}
                                rows={3}
                                className="w-full px-4 py-3 rounded-lg bg-[#2a1a5e] text-white border border-purple-300 focus:border-purple-500 focus:outline-none"
                                placeholder="e.g., Software Development, Data Science, AI/ML, Cybersecurity"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium mb-2">Experience</label>
                            <textarea
                                name="experience"
                                value={profile.experience}
                                onChange={handleInputChange}
                                rows={3}
                                className="w-full px-4 py-3 rounded-lg bg-[#2a1a5e] text-white border border-purple-300 focus:border-purple-500 focus:outline-none"
                                placeholder="Describe your projects, internships, or work experience"
                            />
                        </div>
                    </div>

                    <div className="flex gap-4 mt-8">
                        <button
                            type="submit"
                            className="flex-1 px-6 py-3 bg-purple-300 text-gray-800 rounded-full font-semibold hover:bg-purple-200 transition shadow-lg"
                        >
                            Save Profile
                        </button>
                        <Link
                            href="/"
                            className="flex-1 px-6 py-3 bg-gray-600 text-white rounded-full font-semibold hover:bg-gray-500 transition text-center"
                        >
                            Cancel
                        </Link>
                    </div>
                </form>
            </main>
        </div>
    );
}
