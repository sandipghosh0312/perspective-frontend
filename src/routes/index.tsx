import MessageBubble from '#/components/MessageBubble';
import Navbar from '#/components/Navbar';
import { SignedIn, SignedOut, SignInButton } from '@clerk/clerk-react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

type Message = {
  role: "user" | "assistant";
  content?: string;
  summary?: string;
  proHeader?: string,
  conHeader?: string,
  pro?: string[];
  con?: string[];
  deepDive?: string;
};


export const Route = createFileRoute('/')({ component: Home })


function Home() {
  const [topic, setTopic] = useState("");
  const [prompt, setPrompt] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [aiState, setAiState] = useState<"idle" | "thinking" | "analysing" | "done" | "error">("idle");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isChatMode, setIsChatMode] = useState(false);

  useEffect(() => {
  const stored = localStorage.getItem("prefill_prompt");

  if (stored) {
    setPrompt(stored);
    localStorage.removeItem("prefill_prompt"); // clean up
  }
}, []);
  

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 28 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.75,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const stagger: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  // Scroll to bottom when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || aiState === "thinking" || aiState === "analysing") return;

    // Add user message
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: prompt,
      },
    ]);

    const userPrompt = prompt;
    setPrompt("");
    setAiState("thinking");
    setIsChatMode(true);

    try {
      const res = await fetch(import.meta.env.VITE_BACKEND_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ prompt: userPrompt })
      });

      const data = await res.json();

      setAiState("analysing");

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          summary: data.summary || "No summary available",
          proHeader: data.proHeader || "Advantages",
          conHeader: data.conHeader || "Concerns",
          pro: Array.isArray(data.pro) ? data.pro : [],
          con: Array.isArray(data.con) ? data.con : [],
          deepDive: data.deepDive || "",
        },
      ]);
      setAiState("done");
    } catch (err) {
      setAiState("error");
    }
  };

  // Handle Enter to submit, Shift+Enter for new line
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (prompt.trim() && aiState !== "thinking" && aiState !== "analysing") {
        handleSubmit(e as any);
      }
    }
  };

  return (
    <main className="relative min-h-screen bg-[#050505]">
      {/* Fixed Navbar */}
      <div className="fixed top-0 left-0 w-full z-30">
        <Navbar aiState={aiState} />
      </div>
      <SignedOut>
        <div className="min-h-screen bg-[#050505] text-white overflow-hidden">

          {/* Ambient Background */}
          <div className="fixed inset-0 pointer-events-none -z-10">
            <motion.div
              animate={{ x: [0, 40, 0], y: [0, -25, 0] }}
              transition={{ duration: 14, repeat: Infinity }}
              className="absolute top-24 -left-30 w-105 h-105 rounded-full bg-[#6e5548]/10 blur-[130px]"
            />

            <motion.div
              animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
              transition={{ duration: 16, repeat: Infinity }}
              className="absolute bottom-20 -right-30 w-105 h-105 rounded-full bg-[#2d241f]/20 blur-[140px]"
            />

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.03),transparent_35%)]" />
          </div>

          {/* HERO */}
          <section className="max-w-7xl mx-auto px-6 md:px-10 pt-28 pb-24">

            <div className="grid md:grid-cols-2 gap-14 items-center">

              {/* LEFT */}
              <motion.div
                variants={stagger}
                initial="hidden"
                animate="show"
              >

                <motion.div
                  variants={fadeUp}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/3 text-sm text-white/60 mb-8 backdrop-blur-xl"
                >
                  <span className="w-2 h-2 rounded-full bg-[#8a6f5e] animate-pulse" />
                  Built for clearer thinking
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  className="text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.95]"
                >
                  <span className="block">See both sides.</span>
                  <span className="block bg-linear-to-r from-[#e6d3c8] via-[#b79d90] to-[#7b6255] bg-clip-text text-transparent">
                    Think better.
                  </span>
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  className="mt-8 text-lg md:text-xl text-white/55 leading-8 max-w-xl"
                >
                  Perspective helps you examine any idea from multiple angles,
                  break free from echo chambers, and make more informed decisions.
                </motion.p>

                {/* Input */}
                <motion.div
                  variants={fadeUp}
                  className="mt-10 rounded-3xl border border-white/10 bg-white/3 backdrop-blur-2xl p-2 shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
                >
                  <div className="flex flex-col md:flex-row gap-3">

                    <input
                      placeholder="Enter a topic, question, or idea..."
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="flex-1 bg-transparent px-5 py-4 outline-none text-white placeholder:text-white/25"
                    />
                    <SignInButton mode="modal">
                      <button className="px-6 py-4 rounded-2xl bg-linear-to-br from-[#4a372d] via-[#2a211d] to-[#111111] border border-white/10 hover:scale-[1.03] transition-all duration-300">
                        Analyse
                      </button>
                    </SignInButton>

                  </div>
                </motion.div>

                {/* Chips */}
                <motion.div
                  variants={fadeUp}
                  className="mt-7 flex flex-wrap gap-3"
                >
                  {[
                    "Should humans colonize Mars?",
                    "Remote work vs office?",
                    "AI in education",
                    "Universal basic income",
                  ].map((item, i) => (
                    <motion.button
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setTopic(item)}
                      key={i}
                      className="px-4 py-2 rounded-full border border-white/10 bg-white/2 text-sm text-white/55 hover:text-white hover:bg-white/5 transition"
                    >
                      {item}
                    </motion.button>
                  ))}
                </motion.div>

              </motion.div>

              {/* RIGHT CARD */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96, x: 30 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.9 }}
                className="relative"
              >

                <div className="absolute inset-0 rounded-[36px] bg-linear-to-br from-[#6e5548]/15 to-transparent blur-3xl" />

                <motion.div
                  whileHover={{ y: -6 }}
                  className="relative rounded-[36px] border border-white/10 bg-white/3 backdrop-blur-2xl p-6 shadow-[0_30px_100px_rgba(0,0,0,0.55)]"
                >

                  <div className="flex items-center justify-between mb-6">
                    <div className="text-sm text-white/45">Example Analysis</div>
                    <div className="text-sm text-[#b79d90]">Perspective</div>
                  </div>

                  <h3 className="text-2xl font-semibold mb-6">
                    Should humans colonize Mars?
                  </h3>

                  <div className="grid md:grid-cols-2 gap-5">

                    {["For", "Against"].map((side, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35 + i * 0.18 }}
                        className="rounded-3xl border border-white/8 bg-[#0d0d0d] p-5"
                      >
                        <p className="text-[#d7c3b6] text-sm mb-4">{side}</p>

                        <div className="space-y-4 text-sm">
                          <div>
                            <p className="text-white font-medium">
                              {side === "For"
                                ? "Species survival"
                                : "Extreme cost"}
                            </p>
                            <p className="text-white/45">
                              Balanced reasoning helps reveal trade-offs clearly.
                            </p>
                          </div>

                          <div>
                            <p className="text-white font-medium">
                              {side === "For"
                                ? "Innovation catalyst"
                                : "Hostile environment"}
                            </p>
                            <p className="text-white/45">
                              Important considerations often hidden by bias.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}

                  </div>

                </motion.div>

              </motion.div>

            </div>
          </section>
          

          {/* HOW IT WORKS */}
          <section className="max-w-7xl mx-auto px-6 md:px-10 py-24">

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-center mb-16"
            >
              <p className="text-white/40 text-sm tracking-[0.25em] uppercase mb-4">
                Process
              </p>

              <h2 className="text-4xl md:text-5xl font-semibold">
                How it works
              </h2>

              <p className="mt-4 text-white/50 max-w-2xl mx-auto">
                A refined workflow designed to expand thinking without noise.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">

              {[
  {
    num: "01",
    title: "Enter a topic",
    description: "Pose any question, idea, or debate you want to explore deeper.",
  },
  {
    num: "02", 
    title: "AI examines both sides",
    description: "Our system maps arguments, identifies blind spots, and structures multiple viewpoints.",
  },
  {
    num: "03",
    title: "Think with clarity",
    description: "Review balanced insights, challenge assumptions, and make more informed decisions.",
  },
].map(({ num, title, description }, i) => (
  <motion.div
    key={i}
    initial={{ opacity: 0, y: 26 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: i * 0.15 }}
    whileHover={{ y: -8 }}
    className="rounded-3xl border border-white/10 bg-white/3 backdrop-blur-xl p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
  >
    <p className="text-[#8a6f5e] text-sm mb-4">{num}</p>
    <h3 className="text-xl font-semibold mb-3">{title}</h3>
    <p className="text-white/50 leading-7">{description}</p>
  </motion.div>
))}

            </div>
          </section>

          {/* CTA */}
          <section className="max-w-6xl mx-auto px-6 md:px-10 pb-24">

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="rounded-[36px] border border-white/10 bg-linear-to-br from-[#161616] to-[#0b0b0b] p-10 md:p-14 shadow-[0_30px_100px_rgba(0,0,0,0.45)]"
            >

              <div className="flex flex-col md:flex-row gap-8 md:items-center md:justify-between">

                <div>
                  <h2 className="text-4xl md:text-5xl font-semibold leading-tight">
                    Ready to think beyond the algorithm?
                  </h2>

                  <p className="mt-4 text-white/50 max-w-xl leading-8">
                    Join people who prefer nuance over noise.
                  </p>
                </div>

                <Link to="/signup" className="px-7 py-4 rounded-2xl bg-white text-black font-medium hover:scale-105 transition">
                  Get started free
                </Link>

              </div>

            </motion.div>

          </section>

        </div>
      </SignedOut>

      <SignedIn>
        {/* Chat Layout */}
        <div className="relative min-h-screen flex flex-col overflow-hidden bg-[#050505] text-white">
          {/* ================= PREMIUM BACKGROUND ================= */}
          <div className="pointer-events-none absolute inset-0">

            {/* Base gradient */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,#080808_0%,#050505_45%,#040404_100%)]" />

            {/* Warm smoke glow */}
            <div className="absolute top-0 left-1/2 -translate-x-175 h-95 rounded-full bg-[#3b2a22]/18 blur-[140px]" />

            {/* Secondary subtle glow */}
            <div className="absolute right-0 top-24 w-[320px] h-80 rounded-full bg-[#1d1715]/20 blur-[120px]" />

            {/* Bottom fade */}
            <div className="absolute bottom-0 inset-x-0 h-72 bg-linear-to-t from-black/50 to-transparent" />

            {/* Premium vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.28)_100%)]" />

            {/* Noise texture */}
            <div className="absolute inset-0 opacity-[0.025] bg-[url('/noise.png')]" />
          </div>

          {/* Navbar Spacer */}
          <div style={{ height: 78 }} />

          {/* ================= MAIN CONTENT ================= */}
          <div
            className="relative z-10 flex-1 w-full flex flex-col items-center px-3"
            style={{
              overflowY: "auto",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              paddingBottom: 130,
            }}
          >
            <style>{`
      .hide-scrollbar::-webkit-scrollbar { display:none; }
      .hide-scrollbar { scrollbar-width:none; -ms-overflow-style:none; }
    `}</style>

            <div className="max-w-3xl w-full hide-scrollbar">
              {messages.length === 0 && aiState === "idle" ? (
                <div className="min-h-[62vh] flex flex-col items-center justify-center text-center px-4">

                  {/* Premium Orb */}
                  <div className="relative mb-10">
                    <div className="absolute inset-0 scale-150 rounded-full bg-[#4a372d]/30 blur-3xl" />

                    <div className="relative w-24 h-24 rounded-full border border-white/10 bg-linear-to-br from-[#2a211e] via-[#161312] to-[#0b0b0b] shadow-[0_0_70px_rgba(80,58,46,0.35)] flex items-center justify-center">
                      <Sparkles className="w-10 h-10 text-white/90" />
                    </div>
                  </div>

                  {/* Heading */}
                  <h1 className="text-5xl md:text-6xl font-light tracking-tight text-white">
                    What would you like to explore?
                  </h1>

                  {/* Subtitle */}
                  <p className="mt-5 text-white/45 text-base md:text-lg max-w-xl leading-relaxed">
                    Ask anything. Get balanced, structured perspectives instantly.
                  </p>

                  {/* Divider */}
                  <div className="mt-8 h-px w-24 bg-linear-to-r from-transparent via-[#6a5548] to-transparent" />
                </div>
              ) : (
                messages.map((msg, i) => (
                  <MessageBubble key={i} message={msg} />
                ))
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* ================= INPUT SECTION ================= */}
          <div className={`fixed bottom-0 left-0 w-full flex justify-center px-3 z-30 transition-all duration-500 ${isChatMode ? "pb-4" : "pb-10"}`}>
            <div className={`w-full transition-all duration-500 ${isChatMode ? "max-w-3xl" : "max-w-2xl"}`}>
              <form onSubmit={handleSubmit}>

                <div className={`relative transition-all duration-300 ${isFocused ? "scale-[1.01]" : ""}`}>

                  {/* Focus glow */}
                  <div className={`absolute -inset-px rounded-3xl blur-md transition-opacity duration-300 ${isFocused ? "opacity-100" : "opacity-0"
                    } bg-linear-to-r from-[#4a372d]/45 via-white/8 to-[#1c1614]/45`} />

                  {/* Main box */}
                  <div className="relative overflow-hidden rounded-3xl border border-white/8 bg-white/6 backdrop-blur-2xl shadow-[0_20px_70px_rgba(0,0,0,0.55)]">
                    <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/15 to-transparent" />

                    {/* subtle top line */}
                    <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />

                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      onFocus={() => setIsFocused(true)}
                      onBlur={() => setIsFocused(false)}
                      onKeyDown={handleKeyDown}
                      placeholder="Ask anything..."
                      className={`w-full bg-transparent text-white placeholder:text-white/35 resize-none outline-none ${isChatMode
                        ? "text-sm min-h-12 max-h-32 px-5 py-4 pr-20"
                        : "text-lg min-h-36 px-6 py-6 pr-24"
                        }`}
                    />

                    {/* Send Button */}
                    {(prompt.trim() || aiState === "thinking" || aiState === "analysing") && (
                      <button
                        type="submit"
                        className={`absolute ${isChatMode
                          ? "bottom-3 right-3 p-2"
                          : "bottom-5 right-5 p-3"
                          } rounded-2xl bg-linear-to-br from-[#2b211d] via-[#1a1513] to-[#0d0d0d] border border-white/5 text-white hover:scale-105 transition-all duration-300 shadow-[0_12px_30px_rgba(0,0,0,0.5)]`}
                      >
                        {(aiState === "thinking" || aiState === "analysing") ? (
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <ArrowUpRight className="w-4 h-4" />
                        )}
                      </button>
                    )}

                    {/* Hint */}
                    {!isChatMode && (
                      <div className="absolute bottom-5 left-6 text-white/20 text-[11px] tracking-wide">
                        Press <span className="text-white/40">Enter</span> to analyse
                      </div>
                    )}
                  </div>
                </div>

              </form>
            </div>
          </div>
        </div>
      </SignedIn>
    </main>
  )
}