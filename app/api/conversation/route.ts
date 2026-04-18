import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Use environment variables for security
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY || "dummy");

export async function POST(request: Request) {
  if (!GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY is not defined.");
  }
  try {
    const body = await request.json();
    const { messages } = body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Invalid request. 'messages' must be a non-empty array." },
        { status: 400 }
      );
    }

    const systemMessage = messages.find((m: any) => m.role === "system")?.content;
    const userMessages = messages.filter((m: any) => m.role !== "system");

    const chatHistory = userMessages.map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      ...(systemMessage && { systemInstruction: systemMessage })
    });
    
    const chat = model.startChat({
      history: chatHistory.slice(0, -1),
      generationConfig: { maxOutputTokens: 1000 },
    });

    const lastMessage = userMessages.at(-1)?.content;
    if (!lastMessage) {
      return NextResponse.json(
        { error: "Last message is missing or invalid." },
        { status: 400 }
      );
    }

    const result = await chat.sendMessage(lastMessage);
    const responseText = await result.response.text();

    return NextResponse.json({
      role: "assistant",
      content: responseText,
    });
  } catch (error) {
    console.error("Error in /api/conversation:", error);
    return NextResponse.json(
      { error: "Internal Server Error. Please try again later." },
      { status: 500 }
    );
  }
}
