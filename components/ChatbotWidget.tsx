"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Send, X } from "lucide-react";
import { useCooldown } from "@/lib/useCooldown";

type Message = {
  role: "user" | "assistant";
  content: string;
  failed?: boolean;
};

type ChatResponse = {
  reply: string;
  lead_saved: boolean;
};

function isChatResponse(value: unknown): value is ChatResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    "reply" in value &&
    typeof value.reply === "string" &&
    "lead_saved" in value &&
    typeof value.lead_saved === "boolean"
  );
}

const quickActions = [
  "IT & Web Development",
  "AI Solutions",
  "BPO / KPO Outsourcing",
  "Logistics Support",
  "Other Inquiry",
];

const initialMessages: Message[] = [
  {
    role: "assistant",
    content: "Hello! Welcome to Velantrio Ventures. How can we help you today?",
  },
];

const chatApiUrl =
  process.env.NEXT_PUBLIC_CHAT_API_URL ?? "https://scamfreeind.in/api/chat";

const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY = 30;
const REQUEST_TIMEOUT_MS = 30_000;

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasStartedChat, setHasStartedChat] = useState(false);
  const [leadSaved, setLeadSaved] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const messageEndRef = useRef<HTMLDivElement>(null);
  const requestInProgressRef = useRef(false);
  const sessionIdRef = useRef<string | null>(null);
  const canSend = useCooldown(1000);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    // Only while open: scrolling a hidden panel can move the page itself.
    if (isOpen) messageEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, isLoading, isOpen]);

  /** Shows the message straight away. If the request fails it is marked, and `retry` sends it again. */
  async function sendMessage(content: string, retry = false) {
    const trimmedContent = content.trim().slice(0, MAX_MESSAGE_LENGTH);
    if (!trimmedContent || requestInProgressRef.current || !canSend()) return;

    const updatedMessages: Message[] = [
      ...(retry ? messages.slice(0, -1) : messages).map(({ role, content }) => ({ role, content })),
      { role: "user", content: trimmedContent },
    ];

    requestInProgressRef.current = true;
    sessionIdRef.current ??=
      typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setHasStartedChat(true);
    setMessages(updatedMessages);
    if (!retry) setInput("");
    setIsLoading(true);

    try {
      const response = await fetch(chatApiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        body: JSON.stringify({
          // No query string: it can carry details the chat service does not need.
          source_page: window.location.origin + window.location.pathname,
          session_id: sessionIdRef.current,
          messages: updatedMessages.slice(-MAX_HISTORY),
        }),
      });

      if (!response.ok) throw new Error(`Chat request failed with ${response.status}`);
      const result: unknown = await response.json();
      if (!isChatResponse(result)) {
        throw new Error("Chat response did not match the expected format");
      }

      setMessages((currentMessages) => [
        ...currentMessages,
        { role: "assistant", content: result.reply },
      ]);
      if (result.lead_saved) setLeadSaved(true);
    } catch {
      setMessages((currentMessages) => [
        ...currentMessages.slice(0, -1),
        { role: "user", content: trimmedContent, failed: true },
      ]);
    } finally {
      requestInProgressRef.current = false;
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  return (
    <div className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 ${isOpen ? "z-[55]" : "z-40"}`}>
      <section
        aria-label="Velantrio chat"
        aria-hidden={!isOpen}
        className={`fixed bottom-22 right-4 sm:bottom-26 sm:right-6 flex h-[520px] w-[360px] max-h-[calc(100dvh-7.5rem)] max-w-[calc(100vw-2rem)] [@media(max-height:500px)]:bottom-3 [@media(max-height:500px)]:max-h-[calc(100dvh-1.5rem)] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white text-stone-900 shadow-[0_16px_50px_-16px_rgba(28,25,23,0.28)] transition-all duration-200 ease-out motion-reduce:transition-none ${
          isOpen
            ? "pointer-events-auto visible translate-y-0 scale-100 opacity-100"
            : "pointer-events-none invisible translate-y-2 scale-[0.98] opacity-0"
        }`}
        role="dialog"
        aria-modal="false"
      >
        <header className="flex shrink-0 items-center justify-between border-b border-[#083596] bg-[#0b45c4] px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white/80 bg-white shadow-sm ring-2 ring-white/20">
              <Image
                src="/chatbot.webp"
                alt=""
                width={44}
                height={44}
                className="h-full w-full scale-[1.55] object-contain"
              />
            </div>
            <div>
              <h2 className="text-sm font-semibold tracking-tight text-white">
                Velantrio Ventures
              </h2>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/80">
                <span
                  aria-label="Online"
                  className="h-2 w-2 rounded-full bg-emerald-400"
                />
                Typically replies in seconds
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close chat"
            className="flex h-9 w-9 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X aria-hidden="true" size={18} />
          </button>
        </header>

        <div
          className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-5"
          aria-live="polite"
          aria-relevant="additions text"
        >
          {messages.map((message, index) => {
            const isUser = message.role === "user";
            return (
              <div
                key={`${message.role}-${index}`}
                className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
              >
                <p
                  className={`max-w-[85%] whitespace-pre-wrap wrap-anywhere rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    isUser
                      ? "rounded-br-md bg-[#0b45c4] text-white"
                      : "rounded-bl-md bg-stone-100 text-stone-800"
                  }`}
                >
                  {message.content}
                </p>
                {message.failed && (
                  <p className="mt-1.5 max-w-[85%] text-right text-xs leading-relaxed text-red-700">
                    Not sent.{" "}
                    <button
                      type="button"
                      onClick={() => void sendMessage(message.content, true)}
                      className="cursor-pointer py-1 font-semibold underline underline-offset-2"
                    >
                      Try again
                    </button>{" "}
                    or <Link href="/contact" className="font-semibold underline underline-offset-2">contact us</Link>
                  </p>
                )}
              </div>
            );
          })}

          {!hasStartedChat && (
            <div className="flex flex-wrap gap-2 pl-1">
              {quickActions.map((action) => (
                <button
                  key={action}
                  type="button"
                  onClick={() => void sendMessage(action)}
                  disabled={isLoading}
                  className="rounded-full border border-stone-300 bg-white px-3 py-2 text-left text-xs font-medium text-stone-700 transition-colors hover:border-stone-500 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-700"
                >
                  {action}
                </button>
              ))}
            </div>
          )}

          {isLoading && (
            <div className="flex justify-start" role="status" aria-label="Replying">
              <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-stone-100 px-4 py-3">
                <span className="sr-only">Velantrio is typing</span>
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-stone-500 [animation-delay:-0.3s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-stone-500 [animation-delay:-0.15s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-stone-500" />
              </div>
            </div>
          )}

          {leadSaved && (
            <div className="flex justify-center">
              <p className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-center text-xs text-emerald-800">
                <span aria-hidden="true">✓ </span>
                Your details have been shared with our team
              </p>
            </div>
          )}
          <div ref={messageEndRef} />
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex shrink-0 items-center gap-2 border-t border-stone-200 bg-white p-3"
        >
          <label className="sr-only" htmlFor="velantrio-chat-input">
            Type your message
          </label>
          <input
            ref={inputRef}
            id="velantrio-chat-input"
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Type your message..."
            autoComplete="off"
            maxLength={MAX_MESSAGE_LENGTH}
            className="h-11 min-w-0 flex-1 rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-base sm:text-sm text-stone-900 outline-none transition-colors placeholder:text-stone-400 focus:border-stone-400 focus:bg-white focus:ring-2 focus:ring-stone-200"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            aria-label="Send message"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0b45c4] text-white transition-colors hover:bg-[#083596] disabled:cursor-not-allowed disabled:bg-stone-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b45c4]"
          >
            <Send aria-hidden="true" size={17} strokeWidth={1.8} />
          </button>
        </form>
      </section>

      <div className={`relative ${isOpen ? "[@media(max-height:500px)]:hidden" : ""}`}>
        {!isOpen && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[#0b45c4]/25 animate-ping motion-reduce:animate-none"
          />
        )}
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close chat" : "Open chat"}
          aria-expanded={isOpen}
          className={`relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center overflow-hidden rounded-full transition duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b45c4] motion-reduce:transition-none ${
            isOpen
              ? "bg-[#0b45c4] text-white shadow-[0_10px_28px_-4px_rgba(11,69,196,0.45)] hover:bg-[#083596]"
              : "border-2 border-[#0b45c4] bg-white ring-4 ring-[#0b45c4]/15 shadow-[0_12px_32px_-4px_rgba(11,69,196,0.45)] hover:bg-blue-50/40"
          }`}
        >
          {isOpen ? (
            <X aria-hidden="true" size={22} strokeWidth={1.8} />
          ) : (
            <Image
              src="/chatbot.webp"
              alt=""
              width={64}
              height={64}
              className="h-full w-full scale-[1.55] object-contain"
            />
          )}
        </button>
        {!isOpen && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0.5 top-0.5 h-3.5 w-3.5 rounded-full bg-emerald-500 ring-2 ring-white"
          />
        )}
      </div>
    </div>
  );
}
