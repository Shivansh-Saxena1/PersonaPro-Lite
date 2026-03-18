import { NextResponse } from "next/server";
import { checkUserLimit, incrementUsage } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { topic, tone, userId } = await req.json();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 1. Check Limits
    const { canGenerate, remaining, isPro } = await checkUserLimit(userId);
    if (!canGenerate) {
      return NextResponse.json({ error: "Daily limit reached. Please upgrade." }, { status: 429 });
    }

    // 2. Prompt Engineering
    const systemPrompt = `
      You are an expert LinkedIn content creator specializing in authentic, human-like storytelling.
      Avoid robotic buzzwords. Use short sentences. Start with a Hook. End with a question.
      
      TONE: ${isPro ? tone : "Professional"} 
      
      Generate 3 distinct variations.
      Output STRICT JSON format: 
      { "variation1": { "hook": "...", "body": "..." }, "variation2": { ... }, "variation3": { ... } }
    `;

    // 3. Call Groq
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Topic: ${topic}` }
        ],
        response_format: { type: "json_object" }
      })
    });

    if (!response.ok) {
        const errorData = await response.json();
        console.error("Groq Error:", errorData);
        throw new Error("AI API request failed");
    }

    const data = await response.json();
    const content = JSON.parse(data.choices[0].message.content);

    // 4. Update Usage
    await incrementUsage(userId);

    return NextResponse.json({ ...content, remaining: remaining - 1 });

  } catch (error) {
    console.error("Server Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}