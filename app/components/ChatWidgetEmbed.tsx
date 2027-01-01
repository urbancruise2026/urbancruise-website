"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type TouchEvent as ReactTouchEvent } from "react";
import { usePathname } from "next/navigation";
import { FaArrowRight, FaCommentDots, FaXmark } from "react-icons/fa6";
import { FaRobot, FaUser } from "react-icons/fa";
import { HiOutlineVideoCamera } from "react-icons/hi";
import { HiSparkles } from "react-icons/hi2";
import { MdOutlineSupportAgent } from "react-icons/md";
import { io } from "socket.io-client";
import { useLocation } from "@/app/context/LocationContext";
import { chatbotApiUrl } from "@/lib/api-urls";
import ChatLeadForm, { type ChatLeadFormValues } from "@/app/components/chatbot/ChatLeadForm";

const VideoCallWidget = dynamic(() => import("@/app/components/chatbot/VideoCallWidget"), { ssr: false });

type Language = "en" | "hi";

interface ChatReply {
  type: "faq" | "category" | "lead" | "support" | "menu";
  label: string;
  value?: string | number;
}

interface ChatMessage {
  id: string;
  role: "assistant" | "user" | "agent";
  text: string;
  replies?: ChatReply[];
}

interface ChatConfig {
  mode: "day" | "night";
  welcomeMessage: Record<Language, string>;
  menu: Array<{ id: string; en: string; hi: string }>;
  consent: {
    notice: Record<Language, string>;
    provisional: boolean;
  };
}

interface Category {
  id: number;
  slug: string;
  name: Record<Language, string>;
}

export default function ChatWidgetEmbed() {
  const { selectedLocation, availableLocations } = useLocation();
  const pathname = usePathname();
  const routeLocation = pathname?.split("/").filter(Boolean)[0];
  const locationSlug = selectedLocation ?? (
    routeLocation && availableLocations.includes(routeLocation)
      ? routeLocation
      : "global"
  );
  const [open, setOpen] = useState(false);
  const [showLauncherMenu, setShowLauncherMenu] = useState(false);
  const [isBackToTopVisible, setIsBackToTopVisible] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [language, setLanguage] = useState<Language>("en");
  const [config, setConfig] = useState<ChatConfig | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [sessionToken, setSessionToken] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [menu, setMenu] = useState<Category[]>([]);
  const [message, setMessage] = useState("");
  const [faqMode, setFaqMode] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [error, setError] = useState("");
  const [pollError, setPollError] = useState("");
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [initializedLocation, setInitializedLocation] = useState<string | null>(null);
  const [realtimeConnected, setRealtimeConnected] = useState(false);
  const [agentTyping, setAgentTyping] = useState(false);
  const dialogRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const messageListRef = useRef<HTMLDivElement>(null);
  const agentTypingTimer = useRef<number | null>(null);
  const chatOpenCycle = useRef(false);
  const leadIdempotencyKey = useRef<string | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ startX: 0, startY: 0, initialX: 0, initialY: 0 });

  useEffect(() => {
    const updateBackToTopVisibility = () =>
      setIsBackToTopVisible(window.scrollY > 300);

    updateBackToTopVisibility();
    window.addEventListener("scroll", updateBackToTopVisibility, {
      passive: true,
    });
    return () =>
      window.removeEventListener("scroll", updateBackToTopVisibility);
  }, []);

  useEffect(() => {
    const toggleChatOptions = () => setShowLauncherMenu((value) => !value);
    window.addEventListener("urban-cruise:toggle-chat-options", toggleChatOptions);
    return () => window.removeEventListener("urban-cruise:toggle-chat-options", toggleChatOptions);
  }, []);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("urban-cruise:chat-options-state", {
      detail: { open: showLauncherMenu },
    }));
  }, [showLauncherMenu]);

  function handleDragStart(event: ReactMouseEvent | ReactTouchEvent) {
    const target = event.target as HTMLElement;
    if (target.closest("button") || target.closest("select") || target.closest("input")) return;

    setIsDragging(true);
    const clientX = "touches" in event ? event.touches[0].clientX : event.clientX;
    const clientY = "touches" in event ? event.touches[0].clientY : event.clientY;
    dragRef.current = {
      startX: clientX,
      startY: clientY,
      initialX: position.x,
      initialY: position.y,
    };
  }

  const handleDragMove = useCallback((event: MouseEvent | TouchEvent) => {
    if (!isDragging) return;
    const clientX = "touches" in event ? event.touches[0].clientX : event.clientX;
    const clientY = "touches" in event ? event.touches[0].clientY : event.clientY;
    setPosition({
      x: dragRef.current.initialX + clientX - dragRef.current.startX,
      y: dragRef.current.initialY + clientY - dragRef.current.startY,
    });
  }, [isDragging]);

  const handleDragEnd = useCallback(() => setIsDragging(false), []);

  useEffect(() => {
    if (!isDragging) return;
    window.addEventListener("mousemove", handleDragMove);
    window.addEventListener("mouseup", handleDragEnd);
    window.addEventListener("touchmove", handleDragMove, { passive: false });
    window.addEventListener("touchend", handleDragEnd);
    return () => {
      window.removeEventListener("mousemove", handleDragMove);
      window.removeEventListener("mouseup", handleDragEnd);
      window.removeEventListener("touchmove", handleDragMove);
      window.removeEventListener("touchend", handleDragEnd);
    };
  }, [isDragging, handleDragMove, handleDragEnd]);

  useEffect(() => {
    if (!open || (initialized && initializedLocation === locationSlug)) return;
    let active = true;

    async function initialize() {
      setSessionToken("");
      setMessages([]);
      setAgentTyping(false);
      setFaqMode(false);
      setShowLeadForm(false);
      setMenu([]);
      setLoading(true);
      setError("");
      try {
        const [configResponse, categoriesResponse] = await Promise.all([
          fetch(chatbotApiUrl("/api/chat/config"), { cache: "no-store" }),
          fetch(chatbotApiUrl("/api/chat/faqs/categories"), {
            cache: "no-store",
          }),
        ]);

        if (!configResponse.ok || !categoriesResponse.ok) {
          throw new Error("Chat service is temporarily unavailable.");
        }

        const [configData, categoryData] = await Promise.all([
          configResponse.json(),
          categoriesResponse.json(),
        ]);
        if (!active) return;

        const tokenStorageKey = `urban-cruise-chat-session:${locationSlug}`;
        const storedToken = window.localStorage.getItem(tokenStorageKey);
        let token = "";
        let history: ChatMessage[] = [];
        if (storedToken && /^[a-f0-9]{64}$/i.test(storedToken)) {
          const historyResponse = await fetch(chatbotApiUrl("/api/chat/messages"), {
            headers: { Authorization: `Bearer ${storedToken}` },
            cache: "no-store",
          });
          if (historyResponse.ok) {
            const historyData = await historyResponse.json() as {
              messages: Array<{ id: string; author: ChatMessage["role"]; text: string }>;
            };
            history = historyData.messages.map(({ id, author, text }) => ({
              id,
              role: author,
              text,
            }));
            token = storedToken;
          } else if (historyResponse.status === 401) {
            window.localStorage.removeItem(tokenStorageKey);
          } else {
            throw new Error("Chat history could not be loaded. Please try again.");
          }
        } else if (storedToken) {
          window.localStorage.removeItem(tokenStorageKey);
        }

        if (!token) {
          const sessionResponse = await fetch(chatbotApiUrl("/api/chat/sessions"), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ languageCode: "en", locationSlug }),
          });
          if (!sessionResponse.ok) throw new Error("Chat service is temporarily unavailable.");
          const sessionData = await sessionResponse.json() as { sessionToken?: unknown };
          if (typeof sessionData.sessionToken !== "string" || !/^[a-f0-9]{64}$/i.test(sessionData.sessionToken)) {
            throw new Error("Chat service returned an invalid session.");
          }
          token = sessionData.sessionToken;
          window.localStorage.setItem(tokenStorageKey, token);
        }
        if (!active) return;

        const chatConfig = configData as ChatConfig;
        if (!chatConfig.consent?.notice?.en || !chatConfig.consent?.notice?.hi) {
          throw new Error("Chat service returned incomplete enquiry consent information.");
        }
        setConfig(chatConfig);
        setCategories(categoryData.categories as Category[]);
        setSessionToken(token);
        setMessages(history.length > 0 ? history : [
          { id: "welcome", role: "assistant", text: chatConfig.welcomeMessage.en },
        ]);
        setInitialized(true);
        setInitializedLocation(locationSlug);
      } catch (initializeError) {
        if (active) {
          setError(
            initializeError instanceof Error
              ? initializeError.message
              : "Chat service is temporarily unavailable.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void initialize();
    return () => {
      active = false;
    };
  }, [open, initialized, initializedLocation, locationSlug]);

  useEffect(() => {
    if (!open) {
      chatOpenCycle.current = false;
      return;
    }
    if (chatOpenCycle.current) return;
    chatOpenCycle.current = true;
    if (!initialized || initializedLocation !== locationSlug || !sessionToken) return;

    let active = true;

    async function refreshHistory() {
      try {
        const response = await fetch(chatbotApiUrl("/api/chat/messages"), {
          headers: { Authorization: `Bearer ${sessionToken}` },
          cache: "no-store",
        });
        if (response.status === 401) {
          window.localStorage.removeItem(`urban-cruise-chat-session:${locationSlug}`);
          if (active) {
            setSessionToken("");
            setInitialized(false);
            setInitializedLocation(null);
          }
          return;
        }
        if (!response.ok) throw new Error("Chat history could not be loaded. Please try again.");

        const data = await response.json() as {
          messages?: Array<{ id: string; author: ChatMessage["role"]; text: string }>;
        };
        if (!active) return;
        setPollError("");
        const history = (data.messages ?? []).map(({ id, author, text }) => ({
          id,
          role: author,
          text,
        }));
        setMessages((current) => {
          const currentIds = new Set(current.map((message) => message.id));
          const missingMessages = history.filter((message) => !currentIds.has(message.id));
          if (!missingMessages.length) return current;
          return [
            ...current.filter((message) => message.id !== "welcome"),
            ...missingMessages,
          ];
        });
      } catch (refreshError) {
        if (active) {
          setPollError(
            refreshError instanceof Error
              ? refreshError.message
              : "Chat history could not be loaded. Please try again.",
          );
        }
      }
    }

    void refreshHistory();
    return () => {
      active = false;
    };
  }, [open, initialized, initializedLocation, locationSlug, sessionToken]);

  useEffect(() => {
    const realtimeUrl = process.env.NEXT_PUBLIC_CHAT_REALTIME_URL;
    if (!open || config?.mode !== "day" || !sessionToken || !realtimeUrl) return;

    const socket = io(realtimeUrl, {
      auth: { sessionToken },
      reconnection: true,
      timeout: 5000,
    });
    socket.on("connect", () => setRealtimeConnected(true));
    socket.on("disconnect", () => {
      setRealtimeConnected(false);
      setAgentTyping(false);
    });
    socket.on("connect_error", () => setRealtimeConnected(false));
    socket.on("chat:agent-message", (event: unknown) => {
      if (!event || typeof event !== "object") return;
      const message = event as { id?: unknown; text?: unknown };
      if (typeof message.id !== "string" || typeof message.text !== "string") return;
      const id = message.id;
      const text = message.text;
      setAgentTyping(false);
      if (agentTypingTimer.current !== null) {
        window.clearTimeout(agentTypingTimer.current);
        agentTypingTimer.current = null;
      }
      setMessages((current) => current.some((item) => item.id === message.id)
        ? current
        : [...current, { id, role: "agent", text }]);
    });
    socket.on("agent:typing", (event: unknown) => {
      if (!event || typeof event !== "object" || typeof (event as { typing?: unknown }).typing !== "boolean") return;
      const typing = (event as { typing: boolean }).typing;
      setAgentTyping(typing);
      if (agentTypingTimer.current !== null) window.clearTimeout(agentTypingTimer.current);
      if (typing) {
        agentTypingTimer.current = window.setTimeout(() => {
          setAgentTyping(false);
          agentTypingTimer.current = null;
        }, 3000);
      }
    });

    return () => {
      socket.disconnect();
      if (agentTypingTimer.current !== null) {
        window.clearTimeout(agentTypingTimer.current);
        agentTypingTimer.current = null;
      }
    };
  }, [open, config?.mode, sessionToken]);

  useEffect(() => {
    if (!open || config?.mode !== "day" || !sessionToken) return;
    let active = true;
    let polling = false;

    async function checkForAgentReplies() {
      if (polling) return;
      polling = true;
      try {
        const response = await fetch(chatbotApiUrl("/api/chat/messages"), {
          headers: { Authorization: `Bearer ${sessionToken}` },
          cache: "no-store",
        });
        if (!response.ok) throw new Error("Agent replies are temporarily unavailable.");
        const data = await response.json() as { messages?: Array<{ id: string; author: string; text: string }> };
        if (!active) return;
        setPollError("");
        const agentMessages = (data.messages ?? [])
          .filter((message) => message.author === "agent")
          .map((message) => ({ id: message.id, role: "agent" as const, text: message.text }));
        setMessages((current) => {
          const currentIds = new Set(current.map((message) => message.id));
          const newMessages = agentMessages.filter((message) => !currentIds.has(message.id));
          if (newMessages.length) {
            setAgentTyping(false);
            if (agentTypingTimer.current !== null) {
              window.clearTimeout(agentTypingTimer.current);
              agentTypingTimer.current = null;
            }
            return [...current, ...newMessages];
          }
          return current;
        });
      } catch (pollingError) {
        if (active) {
          setPollError(pollingError instanceof Error ? pollingError.message : "Agent replies are unavailable.");
        }
      } finally {
        polling = false;
      }
    }

    void checkForAgentReplies();
    const timer = window.setInterval(
      () => void checkForAgentReplies(),
      realtimeConnected ? 15000 : 5000,
    );
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [open, config?.mode, sessionToken, realtimeConnected]);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (open && messageListRef.current) {
      messageListRef.current.scrollTop = messageListRef.current.scrollHeight;
    }
  }, [open, messages.length]);

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
        ),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  function addMessage(role: ChatMessage["role"], text: string, replies?: ChatReply[]) {
    setMessages((current) => [
      ...current,
      { id: `${Date.now()}-${Math.random()}`, role, text, replies },
    ]);
  }

  function openFaqChat() {
    setMenu([]);
    setShowLeadForm(false);
    setFaqMode(true);
    void postMessage({
      text: language === "hi" ? "अक्सर पूछे जाने वाले प्रश्न" : "FAQs",
      faqMenu: true,
      faqMode: true,
    });
  }

  function openAgentChat() {
    setMenu([]);
    setShowLeadForm(false);
    setFaqMode(false);
    void postMessage({
      text: language === "hi" ? "सहायता से बात करें" : "Talk to Support",
    });
  }

  async function postMessage(input: {
    text: string;
    faqId?: number;
    categoryId?: number;
    faqMenu?: boolean;
    faqMode?: boolean;
  }) {
    if (!sessionToken) {
      setError(language === "hi" ? "चैट सत्र तैयार नहीं है।" : "Chat session is not ready.");
      return;
    }
    setLoading(true);
    setError("");
    addMessage("user", input.text);
    try {
      const response = await fetch(chatbotApiUrl("/api/chat/messages"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, sessionToken, languageCode: language }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error("Your message could not be sent.");
      setPollError("");
      const result = data.response as {
        text: string;
        quickReplies: ChatReply[];
        relatedQuestions?: Array<{ id: number; question: string }>;
      };
      if (result.text) {
        addMessage("assistant", result.text, [
          ...result.quickReplies,
          ...(result.relatedQuestions ?? []).map((faq) => ({
            type: "faq" as const,
            label: faq.question,
            value: faq.id,
          })),
        ]);
      }
      if (data.queued === false) {
        setAgentTyping(true);
        if (agentTypingTimer.current !== null) window.clearTimeout(agentTypingTimer.current);
        agentTypingTimer.current = window.setTimeout(() => {
          setAgentTyping(false);
          agentTypingTimer.current = null;
        }, 30000);
      }
    } catch (sendError) {
      setError(sendError instanceof Error ? sendError.message : "Your message could not be sent.");
    } finally {
      setLoading(false);
    }
  }

  function selectReply(reply: ChatReply) {
    setShowLeadForm(false);
    if (reply.type === "category" && typeof reply.value === "number") {
      void postMessage({ text: reply.label, categoryId: reply.value });
    } else if (reply.type === "faq" && typeof reply.value === "number") {
      void postMessage({ text: reply.label, faqId: reply.value });
    } else if (reply.type === "lead") {
      setShowLeadForm(true);
    } else if (reply.type === "menu") {
      setMenu(categories);
    } else if (reply.type === "support") {
      openAgentChat();
    }
  }

  async function handleLeadSubmit(values: ChatLeadFormValues) {
    if (!sessionToken) {
      throw new Error(language === "hi"
        ? "चैट सत्र तैयार नहीं है। कृपया फिर कोशिश करें।"
        : "Your chat session is not ready. Please try again.");
    }

    const idempotencyKey = leadIdempotencyKey.current ?? crypto.randomUUID();
    leadIdempotencyKey.current = idempotencyKey;
    const response = await fetch(chatbotApiUrl("/api/chat/leads"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...values,
        sessionToken,
        idempotencyKey,
        languageCode: language,
      }),
    });
    const data = await response.json() as { confirmation?: unknown };
    if (!response.ok) {
      throw new Error(language === "hi"
        ? "आपकी पूछताछ भेजी नहीं जा सकी। कृपया फिर कोशिश करें।"
        : "Your enquiry could not be sent. Please try again.");
    }
    if (typeof data.confirmation !== "string") {
      throw new Error(language === "hi"
        ? "पूछताछ की पुष्टि नहीं मिल सकी। कृपया फिर कोशिश करें।"
        : "The enquiry confirmation was missing. Please try again.");
    }

    addMessage("assistant", data.confirmation);
    leadIdempotencyKey.current = null;
    setShowLeadForm(false);
  }

  const isHindi = language === "hi";

  if (pathname?.startsWith("/video-call/")) return null;

  return (
    <>
      {!open && !videoOpen && (
        <>
          {showLauncherMenu && (
            <button
              type="button"
              aria-label="Close chat options"
              onClick={() => setShowLauncherMenu(false)}
              className="fixed inset-0 z-[1000] cursor-default bg-transparent"
            />
          )}
          <div
            className={`fixed ${
              isBackToTopVisible
                ? "bottom-[calc(144px+env(safe-area-inset-bottom,0px))] lg:bottom-24"
                : "bottom-[calc(68px+env(safe-area-inset-bottom,0px))] lg:bottom-5"
            } right-4 z-[1001] flex translate-x-0 flex-col items-end gap-3 transition-[bottom] duration-300 ease-out motion-reduce:transition-none lg:right-6`}
          >
            {showLauncherMenu && (
              <div className="flex w-[min(320px,calc(100vw-24px))] flex-col gap-2 rounded-[24px] border border-white/80 bg-white/95 p-3 shadow-[0_16px_48px_rgba(15,23,42,0.2)] backdrop-blur-xl lg:w-[290px]">
                <div className="px-1 pb-1">
                  <p className="text-sm font-bold text-slate-900">How can we help?</p>
                  <p className="mt-0.5 text-xs text-slate-500">Choose how you would like to connect.</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowLauncherMenu(false);
                    setVideoOpen(true);
                  }}
                  className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3 text-left text-slate-900 transition hover:-translate-y-px hover:border-orange-200 hover:bg-orange-50/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100/70 text-orange-600">
                    <HiOutlineVideoCamera className="h-5 w-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-bold text-slate-900">Video Chat</span>
                    <span className="text-xs text-slate-500">Connect with a sales expert.</span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowLauncherMenu(false);
                    setOpen(true);
                  }}
                  className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3 text-left text-slate-900 transition hover:-translate-y-px hover:border-emerald-200 hover:bg-emerald-50/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[#087F35]">
                    <MdOutlineSupportAgent className="h-5 w-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-bold text-slate-900">24×7 Chat</span>
                    <span className="text-xs text-slate-500">Instant answers.</span>
                  </span>
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={() => setShowLauncherMenu(value => !value)}
              aria-expanded={showLauncherMenu}
              aria-label={showLauncherMenu ? "Close chat options" : "Open Urban Cruise chat"}
              className={`animate-chat-launcher hidden h-[58px] w-[58px] items-center justify-center rounded-full text-white shadow-[0_10px_28px_rgba(8,127,53,0.35)] transition-transform hover:-translate-y-0.5 lg:flex ${
                showLauncherMenu ? "bg-amber-500" : "bg-[#087F35]"
              }`}
            >
              {showLauncherMenu
                ? <FaXmark className="text-xl" aria-hidden="true" />
                : <FaCommentDots className="text-xl" aria-hidden="true" />}
            </button>
          </div>
        </>
      )}

      {videoOpen && (
        <VideoCallWidget
          onClose={() => setVideoOpen(false)}
          sessionToken={sessionToken}
          locationSlug={locationSlug}
        />
      )}

      {open && (
        <section
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="urban-cruise-chat-title"
          style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
          className={`animate-chat-widget-in fixed bottom-1 right-1 z-[1001] flex h-[min(600px,calc(100dvh-8px))] w-[min(380px,calc(100vw-8px))] flex-col overflow-hidden rounded-2xl bg-[#f7f8f5] shadow-2xl sm:bottom-24 sm:right-5 sm:h-[600px] sm:w-[380px] ${
            isDragging ? "cursor-grabbing select-none" : ""
          }`}
        >
          <header
            onMouseDown={handleDragStart}
            onTouchStart={handleDragStart}
            className="relative z-10 flex flex-col bg-[#0a192f] text-white shadow-md"
          >
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-emerald-300">
                    <FaRobot className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#0a192f] bg-[#03C35E]" />
                </div>
                <div className="flex flex-col">
                  <h2 id="urban-cruise-chat-title" className="text-sm font-bold tracking-wide">Urban Cruise</h2>
                  <p className="text-[11px] font-medium text-slate-300">Agent support · 09:00–21:00 IST</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  <FaXmark className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-center gap-1.5 border-b border-stone-200 bg-slate-50 py-1.5 text-[10px] font-semibold tracking-widest text-slate-500">
              <span>POWERED BY</span>
              <span className="flex items-center gap-1 text-[#0a192f]">
                XORA <HiSparkles className="h-3 w-3 text-[#03C35E]" aria-hidden="true" />
              </span>
            </div>
          </header>

          {loading && !messages.length ? (
            <div className="flex flex-1 items-center justify-center text-sm text-slate-600" role="status">
              {isHindi ? "चैट लोड हो रही है..." : "Loading chat..."}
            </div>
          ) : (
            <>
              <div ref={messageListRef} className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-stone-300 hover:[&::-webkit-scrollbar-thumb]:bg-stone-400" aria-live="polite">
                {error && (
                  <div className="m-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-900" role="alert">
                    {error}
                  </div>
                )}
                {pollError && (
                  <div className="mx-4 mt-4 rounded-lg border border-amber-200 bg-amber-50 p-2 text-center text-xs text-amber-900" role="alert">
                    {pollError}
                  </div>
                )}
                <div className="flex flex-col gap-4 p-4">
                {messages.map((chatMessage) => (
                  <div
                    key={chatMessage.id}
                    className={`flex w-full items-end gap-2 ${
                      chatMessage.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {chatMessage.role !== "user" && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[#03C35E]">
                        <FaRobot className="h-4 w-4" aria-hidden="true" />
                      </div>
                    )}
                    <div
                      className={`flex max-w-[75%] flex-col rounded-2xl px-4 py-3 text-sm shadow-sm ${
                        chatMessage.role === "user"
                          ? "rounded-br-sm bg-[#03C35E] text-white"
                          : chatMessage.role === "agent"
                            ? "rounded-bl-sm bg-emerald-600 text-white"
                            : "rounded-bl-sm border border-stone-100 bg-white text-slate-800"
                      }`}
                    >
                      {chatMessage.role !== "user" && (
                        <span className="mb-1 text-[10px] font-bold uppercase tracking-wider opacity-80">
                          {chatMessage.role === "agent" ? "Support Agent" : "Urban Cruise"}
                        </span>
                      )}
                      <p className="whitespace-pre-wrap break-words">{chatMessage.text}</p>
                      {chatMessage.replies && chatMessage.replies.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {chatMessage.replies.map((reply) => (
                            <button
                              key={`${reply.type}-${String(reply.value ?? reply.label)}`}
                              type="button"
                              onClick={() => selectReply(reply)}
                              className="rounded-full border border-[#03C35E]/30 bg-white px-3 py-2 text-left text-xs font-medium text-emerald-950 transition hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                            >
                              {reply.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    {chatMessage.role === "user" && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-500">
                        <FaUser className="h-4 w-4" aria-hidden="true" />
                      </div>
                    )}
                  </div>
                ))}
                </div>
                {agentTyping && (
                  <p className="px-6 pb-4 text-xs font-medium text-slate-500" role="status" aria-label="Agent is typing">
                    {isHindi ? "टाइप कर रहा है..." : "Typing..."}
                  </p>
                )}
              </div>

              {menu.length > 0 && (
                <div className="border-t border-stone-200 bg-white px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    {menu.map((category) => (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => {
                          setMenu([]);
                          void postMessage({
                            text: category.name[language],
                            categoryId: category.id,
                          });
                        }}
                        className="rounded-full border border-[#03C35E]/30 bg-white px-3 py-2 text-xs font-medium text-emerald-950 hover:bg-emerald-50"
                      >
                        {category.name[language]}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {showLeadForm ? (
                config && (
                  <ChatLeadForm
                    language={language}
                    notice={config.consent.notice[language]}
                    provisionalNotice={config.consent.provisional}
                    onCancel={() => {
                      setShowLeadForm(false);
                      leadIdempotencyKey.current = null;
                    }}
                    onSubmit={handleLeadSubmit}
                  />
                )
              ) : (
                <>
                  <form
                    onSubmit={(event) => {
                      event.preventDefault();
                      const text = message.trim();
                      if (!text || loading) return;
                      setMessage("");
                      void postMessage({ text, faqMode });
                    }}
                    className="flex items-center gap-2 border-t border-stone-200 bg-white p-3"
                  >
                    <button
                      type="button"
                      onClick={faqMode ? openAgentChat : openFaqChat}
                      aria-label={faqMode
                        ? isHindi ? "एजेंट चैट पर जाएँ" : "Switch to agent chat"
                        : isHindi ? "FAQ विषय देखें" : "Browse FAQs"}
                      aria-pressed={faqMode}
                      disabled={!sessionToken || loading}
                      className={`h-10 shrink-0 rounded-xl border px-2.5 text-xs font-semibold transition ${
                        faqMode
                          ? "border-emerald-700 bg-emerald-50 text-emerald-800"
                          : "border-stone-300 text-slate-700 hover:border-emerald-700 hover:bg-emerald-50"
                      }`}
                    >
                      {faqMode ? isHindi ? "एजेंट" : "Agent" : "FAQ"}
                    </button>
                    <label htmlFor="urban-chat-message" className="sr-only">Chat message</label>
                    <input
                      id="urban-chat-message"
                      value={message}
                      onChange={(event) => {
                        const nextMessage = event.target.value;
                        setMessage(nextMessage);
                        setLanguage(/[\u0900-\u097F]/.test(nextMessage) ? "hi" : "en");
                      }}
                      maxLength={1000}
                      disabled={!sessionToken || loading}
                      placeholder={faqMode
                        ? isHindi ? "अपना FAQ सवाल लिखें..." : "Type your FAQ question..."
                        : isHindi ? "अपना प्रश्न लिखें..." : "Type your question..."}
                      className="h-10 min-w-0 flex-1 rounded-xl border border-stone-300 px-4 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-emerald-700"
                    />
                    <button
                      type="submit"
                      disabled={!sessionToken || loading || !message.trim()}
                      aria-label={isHindi ? "संदेश भेजें" : "Send message"}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#03C35E] text-white transition hover:bg-emerald-700 disabled:opacity-60"
                    >
                      <FaArrowRight aria-hidden="true" />
                    </button>
                  </form>
                </>
              )}

            </>
          )}
        </section>
      )}
    </>
  );
}