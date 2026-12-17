"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle, Send, X } from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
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
  "BPO / KPO Outsourcing",
  "UK Logistics Support",
  "Other Inquiry",
];

const initialMessages: Message[] = [
  {
    role: "assistant",
    content: "Hello! Welcome to Velantrio Ventures. How can we help you today?",
  },
];

const fallbackReply =
  "I'm sorry, I couldn't send that just now. Please try again in a moment, or reach out through our contact page.";
const chatApiUrl =
  process.env.NEXT_PUBLIC_CHAT_API_URL ?? "https://scamfreeind.in/api/chat";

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
  const sessionIdRef = useRef(
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
  );

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, isOpen]);

  async function sendMessage(content: string) {
    const trimmedContent = content.trim();
    if (!trimmedContent || requestInProgressRef.current) return;

    const updatedMessages: Message[] = [
      ...messages,
      { role: "user", content: trimmedContent },
    ];

    requestInProgressRef.current = true;
    setHasStartedChat(true);
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch(chatApiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source_page: window.location.href,
          session_id: sessionIdRef.current,
          messages: updatedMessages,
        }),
      });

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
        ...currentMessages,
        { role: "assistant", content: fallbackReply },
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
    <div className="fixed bottom-6 right-6 z-50">
      <section
        aria-label="Velantrio chat"
        aria-hidden={!isOpen}
        className={`fixed bottom-24 right-6 flex h-[520px] w-[360px] max-h-[80vh] max-w-[calc(100vw-2rem)] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white text-stone-900 shadow-[0_16px_50px_-16px_rgba(28,25,23,0.28)] transition-all duration-200 ease-out motion-reduce:transition-none ${
          isOpen
            ? "pointer-events-auto visible translate-y-0 scale-100 opacity-100"
            : "pointer-events-none invisible translate-y-2 scale-[0.98] opacity-0"
        }`}
        role="dialog"
        aria-modal="false"
      >
        <header className="flex shrink-0 items-center justify-between border-b border-stone-200 bg-stone-50 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-900 text-white">
              <MessageCircle aria-hidden="true" size={19} strokeWidth={1.8} />
            </div>
            <div>
              <h2 className="text-sm font-semibold tracking-tight text-stone-900">
                Velantrio Ventures
              </h2>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-stone-500">
                <span
                  aria-label="Online"
                  className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                />
                Typically replies in seconds
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close chat"
            className="flex h-9 w-9 items-center justify-center rounded-full text-stone-500 transition-colors hover:bg-stone-200 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-700"
          >
            <X aria-hidden="true" size={18} />
          </button>
        </header>

        <div
          className="flex-1 space-y-4 overflow-y-auto px-4 py-5"
          aria-live="polite"
          aria-relevant="additions text"
        >
          {messages.map((message, index) => {
            const isUser = message.role === "user";
            return (
              <div
                key={`${message.role}-${index}`}
                className={`flex ${isUser ? "justify-end" : "justify-start"}`}
              >
                <p
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    isUser
                      ? "rounded-br-md bg-stone-900 text-white"
                      : "rounded-bl-md bg-stone-100 text-stone-800"
                  }`}
                >
                  {message.content}
                </p>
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
            className="h-11 min-w-0 flex-1 rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm text-stone-900 outline-none transition-colors placeholder:text-stone-400 focus:border-stone-400 focus:bg-white focus:ring-2 focus:ring-stone-200"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            aria-label="Send message"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-stone-900 text-white transition-colors hover:bg-stone-700 disabled:cursor-not-allowed disabled:bg-stone-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-700"
          >
            <Send aria-hidden="true" size={17} strokeWidth={1.8} />
          </button>
        </form>
      </section>

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        aria-expanded={isOpen}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-stone-900 text-white shadow-lg shadow-stone-900/20 transition duration-200 hover:scale-105 hover:bg-stone-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-700 motion-reduce:transition-none"
      >
        {isOpen ? (
          <X aria-hidden="true" size={22} strokeWidth={1.8} />
        ) : (
          <MessageCircle aria-hidden="true" size={23} strokeWidth={1.8} />
        )}
      </button>
    </div>
  );
}
