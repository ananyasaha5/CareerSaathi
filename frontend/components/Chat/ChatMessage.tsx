import React from "react";

export default function ChatMessage({ message, from }: { message: string; from: "user" | "bot"; }) {
    return (
        <div
            className={`my-2 px-4 py-2 rounded-lg max-w-[70%] ${
                from === "user"
                    ? "self-end bg-blue-200 text-gray-900"
                    : "self-start bg-[#6a5ebd] text-white"
            }`}
        >
            {message}
        </div>
    );
}
