import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    const body = await req.json();

    try {
        const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer`, // Replace with your OpenAI key
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo",
                messages: body.messages,
            }),
        });

        if (!openaiRes.ok) {
            const errorText = await openaiRes.text();
            console.error("OpenAI API error:", errorText);
            return NextResponse.json({ error: errorText }, { status: openaiRes.status });
        }

        const data = await openaiRes.json();
        return NextResponse.json(data);
    } catch (error: unknown) {
        // Type guard to safely access error properties
        let message = "Unknown error";
        if (error instanceof Error) {
            message = error.message;
        }
        console.error("Internal API error:", message);
        return NextResponse.json({ error: message }, { status: 500 });
    }
}

