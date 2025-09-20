"use client";
import React, { useState } from "react";
import ChatInput from "./ChatInput";
import axios from "axios";

interface Message {
    message: string;
    from: "user" | "bot";
}

export default function ChatWindow() {
    const [messages, setMessages] = useState<Message[]>([
        {
            message:
                "Namaste! I'm your Career Saathi AI assistant. Ask me anything about career, skills or resources.",
            from: "bot",
        },
    ]);
    const [loading, setLoading] = useState(false);

    const sendMessage = async (message: string) => {
        setMessages((old) => [...old, { message, from: "user" }]);
        setLoading(true);
        try {
            const res = await axios.post(
                "https://api.openai.com/v1/chat/completions",
                {
                    model: "gpt-3.5-turbo",
                    messages: [
                        {
                            role: "system",
                            content: "You are an AI assistant for career resources.",
                        },
                        { role: "user", content: message },
                    ],
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: "Bearer ", // Replace with your API key
                    },
                }
            );
            const botReply =
                res.data.choices?.[0]?.message?.content ?? "Sorry, I couldn't reply.";
            setMessages((old) => [...old, { message: botReply, from: "bot" }]);
        } catch (error) {
            setMessages((old) => [
                ...old,
                { message: "Oops! There was an error.", from: "bot" },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-[500px] max-w-xl bg-[#453369cc] p-6 rounded-xl shadow mx-auto">
            <div className="flex-1 overflow-y-auto flex flex-col mb-2">
                {messages.map((msg, idx) => (
                    <div
                        key={idx}
                        className={`my-2 px-4 py-2 rounded-lg max-w-[70%] ${
                            msg.from === "user"
                                ? "self-end bg-blue-200 text-gray-900"
                                : "self-start bg-[#6a5ebd] text-white"
                        }`}
                    >
                        {msg.message}
                    </div>
                ))}
                {loading && <div className="italic text-gray-400 p-2">Typing...</div>}
            </div>
            <ChatInput onSend={sendMessage} disabled={loading} />
        </div>
    );
}
