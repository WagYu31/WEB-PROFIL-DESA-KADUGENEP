"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkle,
  ChatCircle,
  PaperPlaneTilt,
  X,
  ArrowsOut,
  ArrowsIn,
  WhatsappLogo,
  ShieldCheck,
  FileText,
  Clock,
  ArrowClockwise,
  CheckCircle,
  WarningCircle,
  CaretDown,
  CaretUp,
  Buildings,
  Info,
} from "@phosphor-icons/react";
import type { CivicQueryResponse, CitationItem } from "@/lib/desa-ai/guardrail-engine";

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  confidenceScore?: number;
  trustVerdict?: "VERIFIED_GROUNDED" | "PARTIALLY_GROUNDED" | "ABSTAINED_OUT_OF_SCOPE";
  citations?: CitationItem[];
  humanEscalation?: {
    role: string;
    whatsappNumber: string;
    prefilledText: string;
  };
  isAbstaining?: boolean;
}

const INITIAL_WELCOME: ChatMessage = {
  id: "welcome-msg",
  sender: "bot",
  text: "Sampurasun! Selamat datang di **DESA AI**, asisten digital resmi pelayanan publik **Desa Kadugenep, Kec. Petir**.\n\nSistem ini dirancang khusus dengan **Trustworthy AI Guardrail** untuk menjamin setiap jawaban bersumber 100% dari SOP dan regulasi resmi desa tanpa halusinasi.\n\nSilakan pilih topik cepat di bawah atau ketikkan pertanyaan Anda!",
  timestamp: "Baru saja",
  confidenceScore: 0.99,
  trustVerdict: "VERIFIED_GROUNDED",
  citations: [],
};

const SUGGESTED_QUESTIONS = [
  { label: "💼 Syarat Bikin SKU (Usaha Tas)", query: "Bagaimana syarat membuat SKU pengrajin tas di Desa Kadugenep?" },
  { label: "📄 Cara Mengajukan SKTM", query: "Apa saja syarat pengajuan Surat Keterangan Tidak Mampu (SKTM)?" },
  { label: "🤝 Kriteria Bansos / BLT", query: "Kriteria warga penerima BLT Dana Desa Kadugenep?" },
  { label: "⏰ Jam Pelayanan Kantor Desa", query: "Kapan jam buka dan jadwal pelayanan kantor Desa Kadugenep?" },
  { label: "🚨 Layanan Ambulans Siaga", query: "Bagaimana cara meminjam ambulans desa untuk kondisi darurat?" },
];

export function DesaAiWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_WELCOME]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeCitationId, setActiveCitationId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen, messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputValue).trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/desa-ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query }),
      });

      if (!res.ok) throw new Error("Gagal menghubungi server");

      const data: CivicQueryResponse = await res.json();

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: data.reply,
        timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
        confidenceScore: data.confidenceScore,
        trustVerdict: data.trustVerdict,
        citations: data.citations,
        humanEscalation: data.humanEscalation,
        isAbstaining: data.isAbstaining,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch {
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: "bot",
        text: "Mohon maaf, sistem sedang mengalami kendala jaringan. Silakan hubungi langsung kantor desa atau coba beberapa saat lagi.",
        timestamp: "Gagal",
        trustVerdict: "ABSTAINED_OUT_OF_SCOPE",
        isAbstaining: true,
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([INITIAL_WELCOME]);
    setActiveCitationId(null);
  };

  return (
    <>
      {/* Floating Action Button (FAB) */}
      <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3">
        {/* Helper Tooltip Badge */}
        {!isOpen && (
          <motion.button
            type="button"
            onClick={() => setIsOpen(true)}
            initial={{ opacity: 0, x: 10, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="hidden sm:flex items-center gap-2 bg-[#071c2c]/95 hover:bg-[#0a2738] backdrop-blur-md text-white text-xs font-medium py-2 px-4 rounded-full shadow-[0_14px_32px_-12px_rgba(6,24,38,0.55)] ring-1 ring-white/15 cursor-pointer transition-colors"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span className="text-white/80 font-normal">Ada yang bisa dibantu?</span>
            <span className="text-amber-200 font-semibold">Tanya DESA AI</span>
          </motion.button>
        )}

        <motion.button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label={isOpen ? "Tutup DESA AI" : "Buka DESA AI Asisten Pelayanan Desa"}
          className="relative group flex items-center justify-center w-14 h-14 sm:w-15 sm:h-15 rounded-full bg-gradient-to-br from-[#071c2c] via-[#0a2f3a] to-emerald-800 text-white shadow-[0_18px_38px_-10px_rgba(6,24,38,0.6),inset_0_1px_0_rgba(255,255,255,0.22)] ring-1 ring-amber-200/30 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          {isOpen ? (
            <X size={22} weight="regular" className="text-white" />
          ) : (
            <span className="relative inline-flex items-center justify-center">
              <ChatCircle size={29} weight="fill" className="text-white" />
              <Sparkle
                size={13}
                weight="fill"
                className="absolute text-[#071c2c] translate-x-[0.5px] -translate-y-[0.5px]"
              />
            </span>
          )}

          {/* Clean single online indicator on outer corner */}
          {!isOpen && (
            <span
              aria-hidden="true"
              className="absolute top-0.5 right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-white"
            />
          )}
        </motion.button>
      </div>

      {/* Main Chat Drawer / Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className={`fixed bottom-24 right-4 sm:right-6 z-50 flex flex-col bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl shadow-slate-900/25 border border-slate-200/80 overflow-hidden transition-all duration-300 ${
              isExpanded
                ? "w-[94vw] sm:w-[560px] h-[86vh] max-h-[850px]"
                : "w-[92vw] sm:w-[430px] md:w-[460px] h-[640px] max-h-[82vh]"
            }`}
          >
            {/* Header */}
            <div className="relative bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white px-5 py-4 flex items-center justify-between border-b border-white/10 select-none">
              <div className="flex items-center gap-3">
                <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-emerald-700 to-teal-900 text-white ring-1 ring-amber-200/30">
                  <ChatCircle size={22} weight="fill" className="text-white" />
                  <Sparkle
                    size={10}
                    weight="fill"
                    className="absolute text-[#071c2c] translate-x-[0.5px] -translate-y-[0.5px]"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 border-2 border-slate-900 rounded-full" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-sm tracking-wide text-white">DESA AI</h3>
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase tracking-wider">
                      Kadugenep
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 flex items-center gap-1">
                    <ShieldCheck size={13} weight="fill" className="text-emerald-400" />
                    <span>Trustworthy RAG • Anti-Halusinasi</span>
                  </p>
                </div>
              </div>

              {/* Header Action Buttons */}
              <div className="flex items-center gap-1 text-slate-300">
                <button
                  onClick={handleResetChat}
                  title="Mulai Percakapan Baru"
                  className="p-1.5 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                >
                  <ArrowClockwise size={17} />
                </button>
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  title={isExpanded ? "Perkecil Ukuran" : "Perbesar Ukuran"}
                  className="hidden sm:inline-flex p-1.5 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                >
                  {isExpanded ? <ArrowsIn size={17} /> : <ArrowsOut size={17} />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  title="Tutup Widget"
                  className="p-1.5 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Scientific Trust Badge Banner */}
            <div className="bg-emerald-50/90 border-b border-emerald-100 px-4 py-1.5 flex items-center justify-between text-[11px] text-emerald-900">
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle size={14} weight="fill" className="text-emerald-600" />
                SOP & Perdes Terverifikasi Resmi
              </span>
              <span className="text-[10px] bg-emerald-600/10 text-emerald-800 font-semibold px-2 py-0.5 rounded-full border border-emerald-600/20">
                TAIIS 2026 Ready
              </span>
            </div>

            {/* Messages Thread Container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm bg-gradient-to-b from-slate-50/60 to-white/90">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  {/* Sender Avatar / Label */}
                  <div className="flex items-center gap-1.5 mb-1 px-1 text-[11px] text-slate-500 font-medium">
                    {msg.sender === "bot" ? (
                      <>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                        <span>Asisten DESA AI</span>
                      </>
                    ) : (
                      <span>Anda (Warga)</span>
                    )}
                    <span className="text-slate-400">• {msg.timestamp}</span>
                  </div>

                  {/* Message Bubble Card */}
                  <div
                    className={`relative max-w-[88%] rounded-2xl p-3.5 shadow-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-gradient-to-tr from-slate-900 to-slate-800 text-white rounded-tr-xs"
                        : "bg-white text-slate-800 border border-slate-200/90 rounded-tl-xs shadow-slate-200/50"
                    }`}
                  >
                    {/* Render Text with Simple Markdown Formatting */}
                    <div className="space-y-2 whitespace-pre-line break-words text-[13px] sm:text-[13.5px]">
                      {msg.text.split("\n\n").map((para, idx) => (
                        <p key={idx}>
                          {para.split("**").map((chunk, cIdx) =>
                            cIdx % 2 === 1 ? (
                              <strong key={cIdx} className="font-semibold text-slate-950">
                                {chunk}
                              </strong>
                            ) : (
                              chunk
                            )
                          )}
                        </p>
                      ))}
                    </div>

                    {/* Scientific Trust & Verification Metrics Pill (For Bot) */}
                    {msg.sender === "bot" && msg.confidenceScore !== undefined && (
                      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
                        <span className="flex items-center gap-1 text-slate-600">
                          <ShieldCheck size={14} weight="fill" className="text-emerald-600" />
                          <span>Validitas Jawaban:</span>
                          <strong className="text-emerald-700 font-semibold">
                            {(msg.confidenceScore * 100).toFixed(0)}% Grounded
                          </strong>
                        </span>

                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider ${
                            msg.trustVerdict === "VERIFIED_GROUNDED"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {msg.trustVerdict === "VERIFIED_GROUNDED" ? "Bebas Halusinasi" : "Fallback"}
                        </span>
                      </div>
                    )}

                    {/* Expandable Citation Badges / Accordion (TAIIS 2026 Core Feature) */}
                    {msg.citations && msg.citations.length > 0 && (
                      <div className="mt-3 space-y-2">
                        <div className="text-[11px] font-semibold text-slate-700 flex items-center gap-1.5">
                          <FileText size={14} weight="bold" className="text-emerald-700" />
                          <span>Rujukan Dokumen Legal Resmi Desa:</span>
                        </div>

                        {msg.citations.map((cite) => {
                          const isExpandedCite = activeCitationId === cite.id;
                          return (
                            <div
                              key={cite.id}
                              className="rounded-xl border border-emerald-200/90 bg-emerald-50/60 overflow-hidden text-xs transition-all"
                            >
                              <button
                                onClick={() =>
                                  setActiveCitationId(isExpandedCite ? null : cite.id)
                                }
                                className="w-full flex items-center justify-between px-3 py-2 text-left font-medium text-emerald-950 hover:bg-emerald-100/50 transition-colors cursor-pointer"
                              >
                                <span className="truncate pr-2 font-semibold">
                                  📌 {cite.legalNumber}
                                </span>
                                <span className="flex items-center gap-1 text-[11px] text-emerald-800 shrink-0">
                                  {isExpandedCite ? "Tutup" : "Lihat Dasar Hukum"}
                                  {isExpandedCite ? <CaretUp size={12} /> : <CaretDown size={12} />}
                                </span>
                              </button>

                              {isExpandedCite && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  className="px-3 pb-3 pt-1 border-t border-emerald-200/50 space-y-1.5 text-slate-700 text-[11.5px]"
                                >
                                  <div>
                                    <span className="text-slate-500 font-normal">Nama Regulasi:</span>{" "}
                                    <span className="font-semibold text-slate-900">
                                      {cite.legalSource}
                                    </span>
                                  </div>
                                  <div className="p-2 rounded bg-white/90 border border-emerald-200/60 text-slate-800 italic">
                                    &ldquo;{cite.excerpt}&rdquo;
                                  </div>
                                  <div className="flex items-center justify-between pt-1 text-[10.5px] text-slate-600">
                                    <span>
                                      <strong>Biaya:</strong> {cite.cost}
                                    </span>
                                    <span>
                                      <strong>Petugas:</strong> {cite.responsibleOfficer.role}
                                    </span>
                                  </div>
                                </motion.div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Human Escalation / Direct WhatsApp Routing (Fallback Guardrail) */}
                    {msg.humanEscalation && (
                      <div className="mt-3 pt-2.5 border-t border-slate-100">
                        <a
                          href={`https://wa.me/${msg.humanEscalation.whatsappNumber}?text=${encodeURIComponent(
                            msg.humanEscalation.prefilledText
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 w-full justify-center px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs shadow-sm hover:shadow transition-all"
                        >
                          <WhatsappLogo size={16} weight="fill" />
                          <span>Hubungi {msg.humanEscalation.role} via WhatsApp</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Bot Typing / Research Indicator */}
              {isLoading && (
                <div className="flex flex-col items-start space-y-1">
                  <div className="flex items-center gap-1.5 px-1 text-[11px] text-slate-500 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    <span>DESA AI memverifikasi rujukan...</span>
                  </div>
                  <div className="bg-white border border-slate-200/90 rounded-2xl rounded-tl-xs p-3 shadow-sm flex items-center gap-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce" />
                      <div
                        className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce"
                        style={{ animationDelay: "0.15s" }}
                      />
                      <div
                        className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce"
                        style={{ animationDelay: "0.3s" }}
                      />
                    </div>
                    <span className="text-xs text-slate-500 italic">
                      Mencari pasal & SOP Desa Kadugenep...
                    </span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions Chips (Visible on initial state or idle) */}
            <div className="px-4 py-2 bg-slate-100/70 border-t border-slate-200/60 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <span className="text-[11px] font-semibold text-slate-600 whitespace-nowrap flex items-center gap-1 mr-1">
                <Sparkle size={12} weight="fill" className="text-amber-500" />
                Pilihan Cepat:
              </span>
              {SUGGESTED_QUESTIONS.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(item.query)}
                  disabled={isLoading}
                  className="px-2.5 py-1 rounded-full bg-white text-slate-700 text-xs font-medium border border-slate-200 hover:border-emerald-500 hover:text-emerald-700 hover:bg-emerald-50/50 whitespace-nowrap transition-all shadow-2xs cursor-pointer shrink-0"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Footer Input Form */}
            <div className="p-3 bg-white border-t border-slate-200/80">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <div className="relative flex-1">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Tanyakan syarat surat, bantuan, atau layanan desa..."
                    disabled={isLoading}
                    className="w-full bg-slate-50 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm rounded-xl px-3.5 py-2.5 pr-8 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
                  />
                  {inputValue && (
                    <button
                      type="button"
                      onClick={() => setInputValue("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 text-white disabled:text-slate-400 shadow-sm transition-all cursor-pointer disabled:cursor-not-allowed shrink-0"
                  aria-label="Kirim Pertanyaan"
                >
                  <PaperPlaneTilt size={18} weight="fill" />
                </button>
              </form>

              {/* Research Footnote */}
              <div className="mt-2 text-center text-[10px] text-slate-600 flex items-center justify-center gap-1">
                <ShieldCheck size={12} weight="fill" className="text-emerald-600" />
                <span>DESA AI v1.0 • Dilengkapi Guardrail Anti-Halusinasi & Sumber Hukum Terbuka</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
