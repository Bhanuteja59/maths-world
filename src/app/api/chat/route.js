import { NextResponse } from "next/server";
import { OpenAI } from "openai";

export const dynamic = "force-dynamic";

export async function POST(req) {
  const client = new OpenAI({
    baseURL: process.env.CHAT_MODEL_BASE_URL,
    apiKey: process.env.HF_TOKEN,
  });

  try {
    const { message } = await req.json();

    const completion = await client.chat.completions.create({
      model: process.env.CHAT_MODEL_NAME,
      messages: [{ role: "user", content: message }],
    });

    return NextResponse.json({ response: completion.choices[0].message.content });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ response: "❌ Failed to get a response." }, { status: 500 });
  }
}
