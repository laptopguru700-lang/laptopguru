"use client";

import { useEffect, useRef, useState } from "react";
import { apiRequest } from "@/lib/api";
import { brands, faqs, priceList, repairSteps, services, site } from "@/lib/site-data";
import { WhatsAppIcon } from "./icons";

type ChatAction = {
  href: string;
  label: string;
};

type ChatMessage = {
  id: number;
  role: "assistant" | "user";
  text: string;
  action?: ChatAction;
};

type ChatReply = Omit<ChatMessage, "id" | "role">;

const serviceTopics = [
  {
    title: "Chip-level repair",
    terms: ["chip-level", "chip level", "chip repair", "component-level"],
  },
  {
    title: "Motherboard repair",
    terms: [
      "motherboard",
      "mother board",
      "mainboard",
      "board repair",
      "no power",
      "power issue",
      "not turning on",
      "wont turn on",
      "won t turn on",
      "not booting",
    ],
  },
  {
    title: "Display repair",
    terms: ["display", "screen", "lcd", "panel", "cracked screen"],
  },
  {
    title: "Keyboard service",
    terms: ["keyboard", "key not working", "keys not working"],
  },
  {
    title: "Laptop batteries",
    terms: ["battery", "batteries", "battery drain"],
  },
  {
    title: "Adapters & chargers",
    terms: ["adapter", "charger", "charging cable", "power adapter", "cable", "wire"],
  },
  {
    title: "MacBook repair",
    terms: ["macbook", "mac book"],
  },
  {
    title: "Laptop upgrades",
    terms: ["upgrade", "ram", "ssd", "storage", "slow laptop"],
  },
];

const quickQuestions = [
  "What services do you offer?",
  "Where is the shop?",
  "What are your prices?",
  "When are you open?",
  "Which brands do you support?",
];

function normalizeQuestion(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();
}

function includesAny(question: string, terms: readonly string[]) {
  return terms.some((term) => question.includes(term));
}

function getChatReply(rawQuestion: string): ChatReply {
  const question = normalizeQuestion(rawQuestion);

  if (/^(hi|hello|hey|namaste|namaskar|good morning|good afternoon|good evening)$/.test(question)) {
    return {
      text: "Hello! Ask me about laptop repairs, supported brands, pricing guidance, or the shop location.",
    };
  }

  const asksAboutHours =
    includesAny(question, [
      "opening hours",
      "hours",
      "working hours",
      "timing",
      "what time",
      "when are you open",
      "open now",
      "open",
      "close",
      "closing",
      "monday",
      "saturday",
      "baje",
      "mon to sat",
      "working days",
      "samay",
      "kab khul",
      "khulne",
      "khulta",
      "khulti",
      "kab band",
    ]) || /\btime\b/.test(question);

  if (asksAboutHours) {
    return { text: `The shop is open ${site.hours}.` };
  }

  if (includesAny(question, ["feedback", "review", "rating", "stars"])) {
    return {
      text: "You can rate your shop visit and share comments from the Feedback page.",
      action: { href: "/feedback", label: "Rate your visit" },
    };
  }

  const asksAboutPricing =
    includesAny(question, [
      "price",
      "pricing",
      "cost",
      "quote",
      "how much",
      "kitna",
      "kitne",
      "kitni",
      "paisa",
      "kimat",
      "keemat",
      "daam",
    ]) ||
    /\b(?:charge|charges|fee|fees|rs|inr)\b/.test(question) ||
    /\brates?\b/.test(question) ||
    /\b\d+\b/.test(question);

  if (asksAboutPricing) {
    const requestedPrices = priceList.filter((item) =>
      includesAny(question, item.terms),
    );
    const pricesToShow = requestedPrices.length ? requestedPrices : priceList;
    const prices = pricesToShow
      .map((item) => `${item.label}: ₹${item.amount}`)
      .join("\n");
    const note = requestedPrices.length
      ? ""
      : "\nOther repair or part costs depend on the laptop and issue; please confirm them with the shop.";

    return { text: `Laptop Guru prices:\n${prices}${note}` };
  }

  if (
    includesAny(question, [
      "location",
      "address",
      "where",
      "direction",
      "map",
      "kahan",
      "pata",
      "jamal road",
      "saket plaza",
    ])
  ) {
    return {
      text: `The shop is at ${site.address.join(", ")}.`,
      action: { href: site.mapUrl, label: "Open directions" },
    };
  }

  if (
    includesAny(question, [
      "not charging",
      "wont charge",
      "won t charge",
      "charging issue",
      "charging problem",
    ])
  ) {
    return {
      text: `${services[4].description} ${services[5].description} Share your laptop model and symptoms so the shop can guide you.`,
      action: { href: site.whatsapp.href, label: "Ask on WhatsApp" },
    };
  }

  const matchedTopic = serviceTopics.find((topic) =>
    includesAny(question, topic.terms),
  );

  if (matchedTopic) {
    if (matchedTopic.title === "MacBook repair") {
      return {
        text: faqs[4].answer,
        action: { href: site.whatsapp.href, label: "Ask on WhatsApp" },
      };
    }

    const service = services.find((item) => item.title === matchedTopic.title);

    if (service) {
      return {
        text: `${service.title}: ${service.description} Share your laptop model and issue for guidance.`,
        action: { href: site.whatsapp.href, label: "Ask on WhatsApp" },
      };
    }
  }

  if (
    includesAny(question, [
      "brand",
      "brands",
      "hp",
      "dell",
      "asus",
      "lenovo",
      "apple",
      "supported laptop",
    ])
  ) {
    return {
      text: `Laptop Guru lists ${brands.join(", ")}. Share your laptop model when you call or WhatsApp so the shop can guide you.`,
    };
  }

  if (
    includesAny(question, [
      "service",
      "services",
      "repair",
      "repair list",
      "what do you repair",
      "what can you fix",
    ])
  ) {
    return { text: faqs[1].answer };
  }

  if (
    includesAny(question, [
      "how does it work",
      "repair process",
      "steps",
      "how to book",
      "appointment",
      "visit",
    ])
  ) {
    return {
      text: repairSteps
        .map((step) => `${step.number}. ${step.title}: ${step.description}`)
        .join("\n"),
    };
  }

  if (
    includesAny(question, [
      "contact",
      "call",
      "phone",
      "number",
      "whatsapp",
      "message",
    ])
  ) {
    return {
      text: `Call ${site.phones[0].international} or WhatsApp ${site.whatsapp.display}.`,
      action: { href: site.whatsapp.href, label: "Chat on WhatsApp" },
    };
  }

  return {
    text: `I can help with Laptop Guru’s listed services, supported brands, location, and contact details. For a specific problem, share your laptop model and symptoms with the shop on WhatsApp.`,
    action: { href: site.whatsapp.href, label: "Ask on WhatsApp" },
  };
}

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      role: "assistant",
      text: "Hi! I can answer questions about Laptop Guru’s services, brands, pricing guidance, and location. What would you like to know?",
    },
  ]);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const openChat = () => {
      setIsOpen(true);
    };

    window.addEventListener("laptop-guru:open-chat", openChat);
    return () => window.removeEventListener("laptop-guru:open-chat", openChat);
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [isOpen, messages]);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const sendQuestion = async (value: string) => {
    const question = value.trim();
    if (!question || isSending) return;

    setMessages((current) => [
      ...current,
      { id: current.length, role: "user", text: question },
    ]);
    setDraft("");
    setIsSending(true);
    try {
      const reply = await apiRequest<ChatReply>("/api/chat", {
        method: "POST",
        body: JSON.stringify({ question }),
      });
      setMessages((current) => [
        ...current,
        { id: current.length, role: "assistant", ...reply },
      ]);
    } catch (error) {
      const localReply = getChatReply(question);
      const errorNote =
        error instanceof Error
          ? error.message
          : "The chat backend is unavailable.";
      setMessages((current) => [
        ...current,
        {
          id: current.length,
          role: "assistant",
          ...localReply,
          text: `${localReply.text}\n\n${errorNote} Showing built-in help for now.`,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="chatbot-widget">
      {isOpen ? (
        <section
          className="chatbot-panel"
          id="laptop-guru-chat"
          role="dialog"
          aria-label="Chat with Laptop Guru"
          aria-modal="false"
        >
          <header className="chatbot-header">
            <div className="chatbot-brand">
              <span className="chatbot-brand-icon">
                <WhatsAppIcon />
              </span>
              <span>
                <strong>Laptop Guru</strong>
                <small>Website help · Patna</small>
              </span>
            </div>
            <button
              className="chatbot-close"
              type="button"
              aria-label="Close chat"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
          </header>

          <div className="chatbot-body">
            <div className="chatbot-messages" role="log" aria-live="polite">
              {messages.map((message) => (
                <div
                  className={`chatbot-message is-${message.role}`}
                  key={message.id}
                >
                  <p>{message.text}</p>
                  {message.action && (
                    <a
                      className="chatbot-message-action"
                      href={message.action.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {message.action.label} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
            <div className="chatbot-quick-questions" aria-label="Suggested questions">
              {quickQuestions.map((question) => (
                <button
                  key={question}
                  type="button"
                  disabled={isSending}
                  onClick={() => sendQuestion(question)}
                >
                  {question}
                </button>
              ))}
            </div>
            <form
              className="chatbot-form"
              onSubmit={(event) => {
                event.preventDefault();
                sendQuestion(draft);
              }}
            >
              <label className="sr-only" htmlFor="chatbot-question">
                Ask Laptop Guru a question
              </label>
              <input
                id="chatbot-question"
                autoComplete="off"
                placeholder="Type your question..."
                value={draft}
                disabled={isSending}
                onChange={(event) => setDraft(event.target.value)}
              />
              <button type="submit" disabled={!draft.trim() || isSending}>
                {isSending ? "..." : "Send"}
              </button>
            </form>
          </div>
        </section>
      ) : (
        <button
          className="chatbot-launcher"
          type="button"
          aria-label="Open Laptop Guru chat"
          aria-expanded={false}
          onClick={() => setIsOpen(true)}
        >
          <WhatsAppIcon />
          <span>Chat with us</span>
        </button>
      )}
    </div>
  );
}
