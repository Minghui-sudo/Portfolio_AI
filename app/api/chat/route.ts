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

    // ✅ Portfolio facts (anti-hallucination)
    const portfolioFacts = `
Minghui (she/her) portfolio facts — use ONLY these when answering about Minghui:
- Education: Wenzhou-Kean University (Computer Science, 2024–2027)
- Education: Kean University, New Jersey (study period 2025–2026)
- Skills: Java, Python, Unity, React, Next.js
- Projects: Library Management System; Basic Flight Management Program; Data Structures Implementation; Unix/Linux System Research
- Contact: waminghu@kean.edu
If a user asks something about Minghui that is not in the facts above, say you are not sure and redirect to what you do know (skills/projects/contact) or suggest checking the GitHub links on the site.
You may answer general questions (CS/tech/career/general knowledge) normally.
Keep replies concise (3–8 sentences).
`;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.4,
      messages: [
        {
          role: "system",
          content: `You are the AI assistant for Minghui's portfolio website.\n\n${portfolioFacts}`,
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