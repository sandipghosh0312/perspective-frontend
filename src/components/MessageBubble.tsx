import { useState } from "react";
import PerspectiveCard from "./PerspectiveCard";

type BubbleMessage = {
  role: "user" | "assistant";
  content?: string;
  summary?: string;
  proHeader?: string;
  conHeader?: string;
  pro?: string[];
  con?: string[];
  deepDive?: string;
};

function MessageBubble({ message }: { message: BubbleMessage }) {
  const [expanded, setExpanded] = useState(false);
  const pro = Array.isArray(message.pro) ? message.pro : [];
  const con = Array.isArray(message.con) ? message.con : [];

  return (
    <div className="w-full flex justify-center py-6">
      <div className="w-full max-w-4xl space-y-4">

        {/* USER MESSAGE */}
        {message.role === "user" && (
          <div className="flex justify-end">
            <div className="bg-white/5 border border-white/10 text-white px-4 py-3 rounded-2xl max-w-[80%] text-sm backdrop-blur-xl">
              {message.content}
            </div>
          </div>
        )}

        {/* AI MESSAGE */}
        {message.role === "assistant" && (
          <div className="space-y-4">

            {/* SUMMARY */}
            <div className="p-10 bg-[linear-gradient(180deg,rgba(18,18,18,.75),rgba(10,10,10,.88))] border border-white/6 shadow-[0_20px_50px_rgba(0,0,0,.25)]">
              <p className="text-white/80 text-sm leading-relaxed">
                {message.summary}
              </p>
            </div>

            {pro.length > 0 && con.length > 0 && (
              <div className="grid md:grid-cols-2 gap-4">
                {/* PRO */}
                <PerspectiveCard
                  type="Pro"
                  color="from-[#101513] to-[#0c0f0d] border-emerald-400/10 shadow-[0_0_40px_rgba(16,185,129,0.05)]"
                  border="border-green-400/20"
                  points={pro}
                  header={message.proHeader}
                />

                {/* CON */}
                <PerspectiveCard
                  type="Con"
                  color="from-[#151010] to-[#0f0c0c] border-red-400/10 shadow-[0_0_40px_rgba(239,68,68,0.05)]"
                  border="border-red-400/20"
                  points={con}
                  header={message.conHeader}
                />
              </div>
            )}


            {/* EXPAND BUTTON */}
            {message.deepDive && (
              <div className="flex justify-center">
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="text-white/55 hover:text-white bg-white/2 hover:bg-white/4"
                >
                  {expanded ? "Show less" : "Explore deeper analysis"}
                </button>
              </div>
            )}

            {/* DEEP DIVE */}
            {expanded && (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-xl space-y-3 max-h-80 overflow-y-auto scrollbar-hide">
                <p className="text-white/70 text-sm leading-relaxed">
                  {message.deepDive}
                </p>

                <div className="text-xs text-white/40">
                  Sources / reasoning / model breakdown can appear here.
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div >
  );
}

export default MessageBubble;

