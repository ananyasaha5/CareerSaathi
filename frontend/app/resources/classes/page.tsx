"use client";
import React, { useState } from 'react';

// Inline SVG Icons
const SearchIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/>
        <path d="m21 21-4.35-4.35"/>
    </svg>
);

const MicIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
        <line x1="12" x2="12" y1="19" y2="22"/>
        <line x1="8" x2="16" y1="22" y2="22"/>
    </svg>
);

const navigationItems = [
    'Friends and Co-hort',
    'Challenges',
    'Skill Mapping Overview',
    'Ask AI',
    'Classes',
    'Settings'
];

const headerNavItems = ['Resources', 'Join us', 'Newsletters'];

const courses = [
    { title: 'Data Visualization', progress: 62, progressText: '38% left' },
    { title: 'Statistics', progress: 88, progressText: '12% left' },
    { title: 'Graphic design', progress: 78, progressText: '22% left' }
];

const courseActions = [
    'Resume class',
    'Ask doubts',
    'Practice Questions',
    'Take Quiz'
];

export default function ClassesPage() {
    const [selectedNavItem, setSelectedNavItem] = useState('Classes');

    return (
        <div
            className="w-[1920px] h-[1080px] overflow-hidden relative"
            style={{
                background: 'linear-gradient(90deg, rgba(21,6,54,1) 30%, rgba(37,106,187,1) 100%)'
            }}
        >
            {/* Header */}
            <header className="flex items-center justify-between px-[37px] py-[30px] relative">
                {/* Left side - Avatar and greeting */}
                <div className="flex items-center gap-[20px]">
                    <div
                        className="w-[82px] h-[78px] rounded-full bg-cover bg-center"
                        style={{
                            backgroundImage: 'url(https://c.animaapp.com/mfrqr1qmyG3VkQ/img/avatars---3d-avatar-26.png)'
                        }}
                    />
                    <div
                        className="text-[#57a1be] text-[48px] font-bold leading-[57.6px]"
                        style={{ fontFamily: 'Inter, Helvetica', letterSpacing: '-0.96px' }}
                    >
                        Hi, Aarav
                    </div>
                </div>
                {/* Center - Logo */}
                <div
                    className="absolute left-1/2 transform -translate-x-1/2 text-[#d7cb4c] text-[48px] font-bold leading-[57.6px]"
                    style={{ fontFamily: 'Inter, Helvetica', letterSpacing: '-0.96px' }}
                >
                    Career Saathi
                </div>
                {/* Right side - Navigation */}
                <nav className="flex items-center gap-[48px]">
                    {headerNavItems.map((item) => (
                        <button
                            key={item}
                            className="text-[#fffbfb] text-[20px] font-medium leading-[30px] hover:text-[#57a1be] transition-colors"
                            style={{ fontFamily: 'Inter, Helvetica' }}
                        >
                            {item}
                        </button>
                    ))}
                    <button
                        className="bg-[#fffbfb] text-[#131313] px-[24px] py-[14px] rounded-[8px] font-medium text-[16px] leading-[24px] hover:bg-[#f0f0f0] transition-colors"
                        style={{ fontFamily: 'Inter, Helvetica', boxShadow: '0px 1px 2px 0px rgba(0,0,0,0.05)' }}
                    >
                        Edit Profile
                    </button>
                </nav>
            </header>
            {/* Search Bar */}
            <div className="flex justify-center px-[37px] mb-[32px]">
                <div
                    className="w-[1842px] h-[45px] rounded-[20px] p-[11px]"
                    style={{ backgroundColor: 'rgba(207, 199, 244, 0.5)' }}
                >
                    <div
                        className="flex items-center gap-[8px] h-full rounded-[100px] px-[16px]"
                        style={{ backgroundColor: 'rgba(120, 120, 128, 0.16)' }}
                    >
                        <SearchIcon />
                        <span
                            className="text-[#999999] text-[17px] font-normal leading-[22px] flex-1"
                            style={{ fontFamily: 'SF Pro, Helvetica', letterSpacing: '-0.08px' }}
                        >
              Search
            </span>
                        <MicIcon />
                    </div>
                </div>
            </div>
            <div className="flex px-[37px] gap-[36px]">
                {/* Sidebar */}
                <aside className="w-[347px] h-[781px]">
                    <div
                        className="w-full h-full rounded-[30px] p-[32px] bg-cover bg-center"
                        style={{
                            backgroundImage: 'url(https://c.animaapp.com/mfrqr1qmyG3VkQ/img/rectangle-1.svg)'
                        }}
                    >
                        <nav className="space-y-[32px] mt-[32px]">
                            {navigationItems.map((item) => (
                                <button
                                    key={item}
                                    onClick={() => setSelectedNavItem(item)}
                                    className={`block w-full text-left text-white text-[32px] font-normal leading-[38.4px] hover:text-[#57a1be] transition-colors p-[16px] rounded-[30px] ${
                                        selectedNavItem === item ? 'bg-black bg-opacity-20' : ''
                                    }`}
                                    style={{ fontFamily: 'Inter, Helvetica' }}
                                >
                                    {item}
                                </button>
                            ))}
                        </nav>
                    </div>
                </aside>
                {/* Main Content */}
                <main className="flex-1">
                    <div
                        className="w-[1492px] h-[781px] rounded-[30px] p-[32px] bg-cover bg-center"
                        style={{
                            backgroundImage: 'url(https://c.animaapp.com/mfrqr1qmyG3VkQ/img/rectangle-2.svg)'
                        }}
                    >
                        <h1
                            className="text-[45px] font-medium leading-[52px] mb-[32px]"
                            style={{ fontFamily: 'Roboto, Helvetica', color: 'rgba(0, 0, 0, 0.2)' }}
                        >
                            Classes
                        </h1>
                        <div className="grid grid-cols-3 gap-[32px]">
                            {courses.map((course) => (
                                <div
                                    key={course.title}
                                    className="rounded-[30px] p-[24px] shadow-lg"
                                    style={{ backgroundColor: 'rgba(244, 235, 235, 0.5)' }}
                                >
                                    {/* Course Title */}
                                    <h2
                                        className="text-[45px] font-medium leading-[52px] text-center mb-[24px]"
                                        style={{ fontFamily: 'Roboto, Helvetica', color: 'rgba(0, 0, 0, 0.2)' }}
                                    >
                                        {course.title}
                                    </h2>
                                    {/* Progress Section */}
                                    <div className="mb-[24px]">
                                        <div
                                            className="rounded-[30px] h-[54px] relative overflow-hidden"
                                            style={{ backgroundColor: 'rgba(244, 228, 228, 0.5)' }}
                                        >
                                            <div
                                                className="bg-[#acf483] rounded-[30px] h-full transition-all duration-500"
                                                style={{ width: `${course.progress}%` }}
                                            />
                                        </div>
                                        <div
                                            className="text-center text-[#620d0d] text-[24px] font-semibold leading-[28.8px] mt-[12px]"
                                            style={{ fontFamily: 'Inter, Helvetica', letterSpacing: '-0.48px' }}
                                        >
                                            {course.progressText}
                                        </div>
                                    </div>
                                    {/* Action Buttons */}
                                    <div className="space-y-[12px]">
                                        {courseActions.map((action) => (
                                            <button
                                                key={action}
                                                className="w-full h-[64px] bg-[#acdaef] hover:bg-[#9bc9d8] text-black rounded-[15px] font-semibold text-[24px] leading-[28.8px] transition-colors shadow-md hover:shadow-lg"
                                                style={{ fontFamily: 'Inter, Helvetica', letterSpacing: '-0.48px' }}
                                            >
                                                {action}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
