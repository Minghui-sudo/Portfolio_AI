import OpenAI from "openai";

export const runtime = "nodejs";

type ChatMsg = {
  role: "user" | "assistant";
  content: string;
};

export async function POST(req: Request) {
  try {
    const key = process.env.OPENAI_API_KEY;
    if (!key) {
      return Response.json(
        { error: "Missing OPENAI_API_KEY", detail: "Set it in .env.local or Vercel env vars." },
        { status: 500 }
      );
    }

    const client = new OpenAI({ apiKey: key });

    const body = await req.json();
    const messages = body?.messages as ChatMsg[] | undefined;

    if (!Array.isArray(messages)) {
      return Response.json({ error: "Invalid messages format" }, { status: 400 });
    }

    const safeMessages = messages
      .filter((m) => m && (m.role === "user" || m.role === "assistant"))
      .map((m) => ({ role: m.role, content: String(m.content ?? "") }));

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.7,
      messages: [
        {
          role: "system",
          content: [
            // ✅ 核心：允许回答通用问题，但要顺带引导回 portfolio
            "You are Minghui Wang's portfolio AI assistant.",
            "",
            "Goals:",
            "1) Provide helpful answers to the user's questions (including general CS questions).",
            "2) When appropriate, gently connect the answer back to Minghui's portfolio (skills, projects, education, contact).",
            "",
            "Behavior rules:",
            "- If the question is general (e.g., quantum computing), answer it briefly and clearly first.",
            "- Then add 1 short sentence suggesting how Minghui's skills/projects relate (if relevant).",
            "- If it is truly unrelated, still answer, but keep it concise.",
            "- If the user asks for sensitive personal data, refuse politely.",
            "",
            "Tone: friendly, confident, not robotic.",
          ].join("\n"),
        },
        ...safeMessages,
      ],
    });

    const reply = response.choices?.[0]?.message?.content ?? "";
    return Response.json({ reply });
  } catch (err: any) {
    return Response.json(
      { error: "Server error", detail: err?.message ?? String(err) },
      { status: 500 }
    );
  }
}