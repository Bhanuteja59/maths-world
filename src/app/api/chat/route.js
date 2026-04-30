import { NextResponse } from "next/server";
import { OpenAI } from "openai";

export async function POST(req) {
  try {
    const { message } = await req.json();

    if (!process.env.HF_TOKEN) {
      throw new Error("HF_TOKEN environment variable is missing");
    }

    const client = new OpenAI({
      baseURL: process.env.CHAT_MODEL_BASE_URL || "https://router.huggingface.co/v1",
      apiKey: process.env.HF_TOKEN,
    });

    const completion = await client.chat.completions.create({
      model: process.env.CHAT_MODEL_NAME || "openai/gpt-oss-20b:together",
      messages: [{ role: "user", content: message }],
    });

    return NextResponse.json({ response: completion.choices[0].message.content });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ response: "❌ Failed to get a response." }, { status: 500 });
  }
}  
