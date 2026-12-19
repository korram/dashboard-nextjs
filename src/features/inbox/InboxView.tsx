"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, Video } from "lucide-react";
import { ClayCard } from "@/components/ui/ClayCard";
import { claySpring, staggerContainer } from "@/core/motion/springs";
import { useCrmStore } from "@/store/useCrmStore";

export function InboxView() {
  const conversations = useCrmStore((s) => s.conversations);
  const markConversationRead = useCrmStore((s) => s.markConversationRead);
  const sendMessage = useCrmStore((s) => s.sendMessage);
  const receiveAutoReply = useCrmStore((s) => s.receiveAutoReply);
  const addToast = useCrmStore((s) => s.addToast);

  const [selectedId, setSelectedId] = useState(conversations[0]?.id ?? "c1");
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);

  const activeConv =
    conversations.find((c) => c.id === selectedId) ?? conversations[0];

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !activeConv) return;
    const convId = activeConv.id;
    sendMessage(convId, text);
    setDraft("");
    setTyping(true);
    setTimeout(() => {
      receiveAutoReply(
        convId,
        "Got it, thanks Mia! Looking forward to our next step."
      );
      setTyping(false);
    }, 1150);
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-[540px]"
    >
      {/* Left Conversations */}
      <ClayCard className="p-4 lg:col-span-4 flex flex-col">
        <div className="flex items-center justify-between px-1 pb-3 border-b border-purple-100">
          <h3 className="text-base font-extrabold">Conversations</h3>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-100 text-clay-deep">
            {conversations.filter((c) => c.unread).length} unread
          </span>
        </div>
        <div className="mt-3 space-y-2 overflow-y-auto flex-1">
          {conversations.map((conv) => {
            const selected = conv.id === activeConv.id;
            return (
              <button
                key={conv.id}
                type="button"
                onClick={() => {
                  setSelectedId(conv.id);
                  markConversationRead(conv.id);
                }}
                className={`w-full text-left p-3 rounded-2xl flex items-start gap-3 transition ${
                  selected
                    ? "bg-gradient-to-r from-purple-100 to-pink-50 border border-purple-200 shadow-sm"
                    : "hover:bg-white/70 border border-transparent"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${conv.avatarColor} text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm`}
                >
                  {conv.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold truncate">{conv.name}</span>
                    <span className="text-[10px] text-[#8c84b3] shrink-0">
                      {conv.time}
                    </span>
                  </div>
                  <p className="text-xs text-clay-muted truncate mt-0.5">
                    {conv.preview}
                  </p>
                </div>
                {conv.unread && (
                  <span className="w-2.5 h-2.5 rounded-full bg-clay-primary mt-2 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </ClayCard>

      {/* Right Chat Thread */}
      <ClayCard className="p-4 sm:p-5 lg:col-span-8 flex flex-col">
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-purple-100">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-11 h-11 rounded-full bg-gradient-to-br ${activeConv.avatarColor} text-white text-sm font-bold flex items-center justify-center shadow-sm shrink-0`}
            >
              {activeConv.initials}
            </div>
            <div className="min-w-0">
              <h4 className="text-base font-extrabold truncate">{activeConv.name}</h4>
              <p className="text-xs text-clay-muted truncate">{activeConv.role}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => addToast(`Video call invite sent to ${activeConv.name}`)}
            className="clay-btn-soft px-3.5 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0"
          >
            <Video className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Call</span>
          </button>
        </div>

        <div className="flex-1 py-4 space-y-3 overflow-y-auto max-h-[380px]">
          {activeConv.messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={claySpring}
              className={`flex flex-col ${
                m.from === "me" ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm shadow-sm ${
                  m.from === "me"
                    ? "bg-gradient-to-br from-[#8b6eff] to-[#6845eb] text-white rounded-br-sm"
                    : "bg-white border border-purple-100 text-clay-ink rounded-bl-sm"
                }`}
              >
                {m.text}
              </div>
              <span className="text-[10px] text-[#8c84b3] mt-1 px-1">{m.time}</span>
            </motion.div>
          ))}
          {typing && (
            <div className="flex items-start">
              <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-white border border-purple-100 shadow-sm flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-clay-primary animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-clay-primary animate-bounce [animation-delay:120ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-clay-primary animate-bounce [animation-delay:240ms]" />
              </div>
            </div>
          )}
        </div>

        <form
          onSubmit={handleSend}
          className="pt-3 border-t border-purple-100 flex items-center gap-2.5"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`Write a reply to ${activeConv.name}...`}
            className="clay-input flex-1 rounded-full px-4 py-2.5 text-sm"
            required
          />
          <button
            type="submit"
            className="clay-btn-primary px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-1.5 shrink-0"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </ClayCard>
    </motion.div>
  );
}
