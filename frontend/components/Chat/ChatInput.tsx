"use client";
import React, { useState } from "react";

interface ChatInputProps {
    onSend: (text: string) => void;
    disabled?: boolean;
}

export default function ChatInput({ onSend, disabled = false }: ChatInputProps) {
    const [input, setInput] = useState("");

    const handleSend = () => {
        if (!input.trim()) return;
        onSend(input.trim());
        setInput("");
    };

    return (
        <div className="flex gap-2 mt-2">
      <textarea
          className="flex-1 p-2 rounded border border-gray-300 text-black resize-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          disabled={disabled}
          rows={2}
          onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
              }
          }}
      />
            <button
                onClick={handleSend}
                className="bg-[#ad9dfe] text-gray-900 py-2 px-4 font-semibold rounded disabled:opacity-60"
                disabled={disabled}
            >
                Send
            </button>
        </div>
    );
}
