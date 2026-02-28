"use client";

import React, { useEffect, useRef, useState } from "react";
import { FiDownload } from "react-icons/fi";
import { FaGithub, FaInstagram, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

// ✅ 新增：Skills 图标（只加不改原有）
import { SiUnity, SiPython, SiJavascript } from "react-icons/si";
import { FaJava, FaReact } from "react-icons/fa";

type Message = {
  role: "assistant" | "user";
  content: string;
};

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! I'm Minghui's AI assistant. How can I help you today?" },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, loading]);

  const handleSend = async () => {
    if (!inputValue.trim() || loading) return;

    const userText = inputValue.trim();
    const newMessages: Message[] = [...messages, { role: "user", content: userText }];

    setMessages(newMessages);
    setInputValue("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data: any = await res.json();

      if (!res.ok) {
        setMessages([
          ...newMessages,
          { role: "assistant", content: `Error: ${data?.error ?? "Unknown error"}` },
        ]);
      } else {
        setMessages([
          ...newMessages,
          { role: "assistant", content: String(data?.reply ?? "") },
        ]);
      }
    } catch {
      setMessages([
        ...newMessages,
        { role: "assistant", content: "Network error." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1c1c22] text-white font-sans">

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-[#1c1c22]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center py-8 px-6">
          <h1 className="text-4xl font-semibold">
            MH.WANG<span className="text-[#D8A7B1]">.</span>
          </h1>
          <div className="flex gap-8 text-sm uppercase">
            <a href="/" className="hover:text-[#D8A7B1]">Home</a>
            {/* ✅ 改为本页锚点，不跳转新页面 */}
            <a href="#skills" className="hover:text-[#D8A7B1]">Skills</a>
            <a href="#resume" className="hover:text-[#D8A7B1]">Resume</a>
            <a href="#contact" className="hover:text-[#D8A7B1]">Contact</a>
            <a href="#questions" className="hover:text-[#D8A7B1]">Questions</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-48 pb-20 px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1">
          <span className="text-xl text-gray-400 block mb-2">Junior Computer Science Student</span>
          <h2 className="text-7xl font-bold mb-6">
            Hello I'm <br />
            <span className="text-[#D8A7B1]">Minghui Wang</span>
          </h2>

          <p className="text-lg text-gray-400 max-w-[600px] mb-8">
  I am a Computer Science student specializing in full-stack development and AI-integrated systems. 
  My focus lies in building scalable web applications using React and Next.js, 
  designing clean component architectures, and integrating large language models 
  into production-ready environments. I combine strong foundations in data structures 
  and system programming with modern web engineering practices to deliver 
  efficient, intelligent, and user-centered solutions.
</p>

          <div className="flex items-center gap-8">

            {/* Download CV */}
            <a
              href="/Minghui_Wang_CV.pdf"
              download
              className="uppercase flex items-center gap-2 border-2 border-[#D8A7B1] text-[#D8A7B1] px-6 py-3 rounded-full font-bold hover:bg-[#D8A7B1] hover:text-[#1c1c22] transition-all"
            >
              Download CV <FiDownload />
            </a>

            {/* Social Icons */}
            <div className="flex gap-4">

              <a
                href="https://github.com/Minghui-sudo"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-[#D8A7B1] rounded-full flex items-center justify-center text-[#D8A7B1] hover:bg-[#D8A7B1] hover:text-[#1c1c22] transition-all"
              >
                <FaGithub />
              </a>

              <a
                href="https://instagram.com/ivy24339"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-[#D8A7B1] rounded-full flex items-center justify-center text-[#D8A7B1] hover:bg-[#D8A7B1] hover:text-[#1c1c22] transition-all"
              >
                <FaInstagram />
              </a>

              <a
                href="mailto:waminghu@kean.edu"
                className="w-10 h-10 border border-[#D8A7B1] rounded-full flex items-center justify-center text-[#D8A7B1] hover:bg-[#D8A7B1] hover:text-[#1c1c22] transition-all"
              >
                <FaEnvelope />
              </a>

            </div>
          </div>
        </div>

        {/* Profile Photo with Animated Ring */}
        <div className="relative">
          <div className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] relative">
            {/* spinning dashed ring */}
            <svg
              className="absolute inset-0 w-full h-full animate-[spin_20s_linear_infinite]"
              viewBox="0 0 506 506"
            >
              <circle
                cx="253"
                cy="253"
                r="250"
                stroke="#D8A7B1"
                strokeWidth="4"
                strokeDasharray="5 10"
                fill="transparent"
              />
            </svg>

            {/* photo */}
            <div className="absolute inset-4 rounded-full overflow-hidden">
              <img src="/me.jpg" alt="Minghui" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Skills Section（新增：放在 Hero 和 Project Experience 中间） */}
      <section
        id="skills"
        className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5"
      >
        <h2 className="text-4xl font-bold mb-12 text-[#D8A7B1]">Technical Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <SkillCard icon={<SiUnity />} name="Unity" />
          <SkillCard icon={<SiPython />} name="Python" />
          <SkillCard icon={<FaJava />} name="Java" />
          <SkillCard icon={<SiJavascript />} name="JavaScript" />
          <SkillCard icon={<FaReact />} name="React" />
        </div>
      </section>

      {/* Project Experience */}
      <section id="resume" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5">
        <h2 className="text-4xl font-bold mb-12 text-[#D8A7B1]">Project Experience</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-[#27272c] p-8 rounded-2xl border border-white/5 hover:border-[#D8A7B1]/50 transition-all">
            <span className="text-[#D8A7B1] text-sm mb-2 block">2023</span>
            <h3 className="text-2xl font-bold mb-4">Library Management System</h3>
            <ul className="text-gray-400 space-y-2 text-sm list-disc pl-4">
              <li>Designed core functions for book addition, deletion, and querying.</li>
              <li>Adopted Object-Oriented Programming (OOP) in Java.</li>
              <li>Used dynamic lists for efficient data storage and logical processing.</li>
            </ul>
          </div>

          <div className="bg-[#27272c] p-8 rounded-2xl border border-white/5 hover:border-[#D8A7B1]/50 transition-all">
            <span className="text-[#D8A7B1] text-sm mb-2 block">2024</span>
            <h3 className="text-2xl font-bold mb-4">Basic Flight Management Program</h3>
            <ul className="text-gray-400 space-y-2 text-sm list-disc pl-4">
              <li>Developed real-time flight status query and information entry modules.</li>
              <li>Supported air transport scenarios with robust backend logic.</li>
              <li>Enhanced user experience through refined console interactions.</li>
            </ul>
          </div>

         {/* Project 3 */}
    <a
      href="https://github.com/Minghui-sudo/PyTorch-AlexNet-Project"
      target="_blank"
      rel="noopener noreferrer"
      className="bg-[#27272c] p-8 rounded-2xl border border-white/5 hover:border-[#D8A7B1]/50 transition-all block hover:scale-[1.02]"
    >
      <span className="text-[#D8A7B1] text-sm mb-2 block">2025-2026</span>
      <h3 className="text-2xl font-bold mb-4">Data Structures Implementation</h3>
      <ul className="text-gray-400 space-y-2 text-sm list-disc pl-4">
        <li>Built and optimized Linked Lists, Binary Trees, and Hash Tables.</li>
        <li>Analyzed algorithm complexity to improve system performance.</li>
        <li>Applied Matrix & Linear Algebra concepts for data processing.</li>
      </ul>
    </a>

    {/* Project 4 */}
    <a
      href="https://github.com/Minghui-sudo/Unity-VR-Project"
      target="_blank"
      rel="noopener noreferrer"
      className="bg-[#27272c] p-8 rounded-2xl border border-white/5 hover:border-[#D8A7B1]/50 transition-all block hover:scale-[1.02]"
    >
      <span className="text-[#D8A7B1] text-sm mb-2 block">2025-2026</span>
      <h3 className="text-2xl font-bold mb-4">Unix/Linux System Research</h3>
      <ul className="text-gray-400 space-y-2 text-sm list-disc pl-4">
        <li>Automated administrative tasks using advanced Shell scripting.</li>
        <li>Explored kernel-level process management and file system hierarchy.</li>
        <li>Configured high-performance development environments in Linux.</li>
      </ul>
    </a>
        </div>
      </section>

      {/* Get In Touch */}
      <section id="contact" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5 pb-40">
        <h2 className="text-4xl font-bold mb-12 text-[#D8A7B1]">Get In Touch</h2>

        <div className="flex flex-col md:flex-row gap-12">
          <div className="flex-1 space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-[#27272c] text-[#D8A7B1] rounded-lg flex items-center justify-center text-2xl">
                <FaEnvelope />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Email</p>
                <p className="text-xl font-medium">waminghu@kean.edu</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-[#27272c] text-[#D8A7B1] rounded-lg flex items-center justify-center text-2xl">
                <FaPhoneAlt />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Phone</p>
                <p className="text-xl font-medium">908-265-5057</p>
              </div>
            </div>
          </div>

          <div className="flex-1 bg-[#27272c] p-8 rounded-2xl border border-white/5 flex flex-col justify-center">
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              I am currently looking for collaborative projects and internships.
            </p>
            <p className="text-[#D8A7B1] font-semibold">
              Wenzhou-Kean University | Kean University
            </p>
          </div>
        </div>
      </section>

            {/* Questions Section */}
      <section
        id="questions"
        className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5 pb-40"
      >
        <div className="bg-[#27272c] p-12 rounded-2xl border border-white/5 text-center">
          <h2 className="text-4xl font-bold mb-6 text-[#D8A7B1]">
            Have Questions?
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            If you have any questions about my background, projects, technical skills, 
            or experience, feel free to ask directly through my AI assistant.
          </p>

          <button
            onClick={() => setChatOpen(true)}
            className="bg-[#D8A7B1] text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition-all"
          >
            Ask My AI Assistant
          </button>

          <p className="text-gray-500 text-sm mt-6">
            The assistant can answer questions about my skills, education, and technical projects.
          </p>
        </div>
      </section>

      {/* AI Assistant */}
      <div className="fixed bottom-8 right-8">
        {chatOpen && (
          <div className="w-80 h-[450px] bg-[#27272c] rounded-2xl shadow-xl flex flex-col overflow-hidden">
            <div className="bg-[#D8A7B1] p-4 text-black font-bold flex justify-between">
              <span>Minghui's AI Assistant</span>
              <button onClick={() => setChatOpen(false)}>×</button>
            </div>

            <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto flex flex-col gap-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-xl text-sm ${
                    msg.role === "assistant"
                      ? "bg-[#1c1c22] text-gray-300 self-start"
                      : "bg-[#D8A7B1] text-black self-end"
                  }`}
                >
                  {msg.content}
                </div>
              ))}
              {loading && <div className="text-gray-400 text-sm">AI is typing...</div>}
            </div>

            <div className="p-4 flex gap-2 bg-[#27272c]">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask me anything..."
                className="flex-1 p-2 bg-[#1c1c22] rounded-lg text-white outline-none"
              />
              <button
                onClick={handleSend}
                className="bg-[#D8A7B1] text-black px-4 py-2 rounded-lg font-bold"
              >
                Send
              </button>
            </div>
          </div>
        )}

        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-16 h-16 bg-[#D8A7B1] rounded-full text-black text-xl font-bold"
        >
          AI
        </button>
      </div>
    </div>
  );
}

/* ✅ 新增：SkillCard（不影响原逻辑） */
function SkillCard({ icon, name }: { icon: React.ReactNode; name: string }) {
  return (
    <div
      className="bg-[#27272c] p-8 rounded-2xl border border-white/5
                 flex flex-col items-center justify-center
                 hover:border-[#D8A7B1]/50 transition-all"
    >
      <div className="text-5xl text-[#D8A7B1] mb-4">{icon}</div>
      <p className="text-lg font-medium">{name}</p>
    </div>
  );
}