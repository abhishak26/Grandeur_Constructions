import { Bot, Send, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { COMPANY } from "@/lib/company";
import { phoneDigits, track } from "@/lib/format";

type Settings = {
  companyName: string;
  tagline: string;
  address: string;
  phone: string | null;
  email: string | null;
  whatsapp: string | null;
  facebook: string | null;
  instagram: string | null;
  linkedin: string | null;
  youtube: string | null;
};

type SocialNetwork = "facebook" | "instagram" | "whatsapp";

function SocialIcon({ network }: { network: SocialNetwork }) {
  if (network === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
        <path d="M13.5 21v-7.3h2.5l.4-2.9h-2.9V9c0-.8.3-1.4 1.5-1.4h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v1.7H7.5v2.9h2.7V21h3.3Z" />
      </svg>
    );
  }

  if (network === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="size-5">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="size-5 fill-current">
      <path d="M16 3.2a12.8 12.8 0 0 0-10.9 19.5L3.2 28.8l6.3-1.8A12.8 12.8 0 1 0 16 3.2Zm0 23.3c-2 0-3.9-.6-5.5-1.7l-.4-.3-3.7 1.1 1.1-3.6-.3-.4A10.7 10.7 0 1 1 16 26.5Zm5.9-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-2.4-1.2-4-2.2-5.1-4.9-.2-.4.2-.4.5-1.3.1-.2.1-.4 0-.6-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.1 3.2 1.3 3.4c.2.2 2.2 3.4 5.4 4.8 2 .9 2.7 1 3.7.8.6-.1 1.9-.8 2.1-1.6.3-.8.3-1.5.2-1.6Z" />
    </svg>
  );
}

export function Footer({
  settings,
  services,
}: {
  settings: Settings;
  services: { slug: string; title: string }[];
}) {
  const socialOptions: { label: string; href: string | null; network?: SocialNetwork }[] = [
    { label: "Facebook", href: settings.facebook, network: "facebook" },
    { label: "Instagram", href: settings.instagram, network: "instagram" },
    { label: "WhatsApp", href: `https://wa.me/${phoneDigits(settings.whatsapp || COMPANY.phone)}`, network: "whatsapp" },
    { label: "LinkedIn", href: settings.linkedin },
    { label: "YouTube", href: settings.youtube },
  ];
  const socials = socialOptions.filter(
    (item): item is { label: string; href: string; network?: SocialNetwork } => item.href !== null,
  );
  const year = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-background">
      <div className="site-footer-content mx-auto grid max-w-7xl gap-x-8 gap-y-6 px-5 py-10 md:grid-cols-12 md:gap-x-10 md:px-8 md:py-12">
        <div className="md:col-span-4 lg:col-span-3">
          <img
            src="/media/grandeur-logo.png"
            alt="Grandeur Constructions"
            className="footer-logo h-auto w-52 max-w-full object-contain object-left"
          />
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-background/75">
            {settings.tagline} A residential and commercial construction practice based in Perambur, Chennai.
          </p>
        </div>
        <div className="md:col-span-3 lg:col-span-2">
          <p className="text-xs font-semibold tracking-widest text-primary uppercase">Visit</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {[
              ["/", "Home"],
              ["/about", "About Us"],
              ["/projects", "Projects"],
              ["/gallery", "Gallery"],
              ["/blog", "Blog"],
              ["/testimonials", "Testimonials"],
              ["/contact", "Contact"],
              ["/consultation", "Consultation"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to as "/"} className="text-background/80 hover:text-background">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3 lg:col-span-3">
          <p className="text-xs font-semibold tracking-widest text-primary uppercase">Services</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: service.slug }}
                  className="text-background/80 hover:text-background"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2 lg:col-span-4">
          <p className="text-xs font-semibold tracking-widest text-primary uppercase">Office</p>
          <p className="mt-3 max-w-none text-sm leading-relaxed text-background/80">{settings.address}</p>
          <a
            href={`tel:${phoneDigits(COMPANY.phone)}`}
            className="mt-2 block text-sm text-background hover:text-primary"
            onClick={() => track("phone_click", { location: "footer" })}
          >
            {COMPANY.phone}
          </a>
          {settings.email ? (
            <a href={`mailto:${settings.email}`} className="mt-1 block break-words text-sm text-background hover:text-primary">
              {settings.email}
            </a>
          ) : (
            <p className="mt-1 text-sm text-background/60">Email not published yet.</p>
          )}
          {socials.length ? (
            <ul className="mt-3 flex flex-wrap items-center gap-3 text-sm">
              {socials.map(({ label, href, network }) => (
                <li key={label}>
                  <a
                    href={href}
                    className={network
                      ? "grid size-10 place-items-center rounded-full border border-background/25 text-background/80 transition-colors hover:border-primary hover:text-primary"
                      : "text-background/80 hover:text-primary"}
                    aria-label={label}
                    title={label}
                    rel="noreferrer"
                  >
                    {network ? <SocialIcon network={network} /> : label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
      <div className="border-t border-background/15">
        <div className="site-footer-content mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 text-xs text-background/60 md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © {year} {settings.companyName || COMPANY.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/privacy" className="hover:text-background">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-background">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppButton({ hidden = false }: { hidden?: boolean }) {
  if (hidden) return null;
  const digits = "919840822267";
  return (
    <a
      href={`https://wa.me/${digits}`}
      className="whatsapp-float fixed right-4 z-30 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg"
      aria-label="Chat with Grandeur Constructions on WhatsApp"
      onClick={() => track("whatsapp_click")}
      rel="noreferrer"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-8 fill-current">
        <path d="M16 3.2a12.8 12.8 0 0 0-10.9 19.5L3.2 28.8l6.3-1.8A12.8 12.8 0 1 0 16 3.2Zm0 23.3c-2 0-3.9-.6-5.5-1.7l-.4-.3-3.7 1.1 1.1-3.6-.3-.4A10.7 10.7 0 1 1 16 26.5Zm5.9-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-2.4-1.2-4-2.2-5.1-4.9-.2-.4.2-.4.5-1.3.1-.2.1-.4 0-.6-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.1 3.2 1.3 3.4c.2.2 2.2 3.4 5.4 4.8 2 .9 2.7 1 3.7.8.6-.1 1.9-.8 2.1-1.6.3-.8.3-1.5.2-1.6Z" />
      </svg>
    </a>
  );
}

const RELATED_QUERIES = [
  "What services do you offer?",
  "Can I see completed projects?",
  "How do I request a quote?",
] as const;

type RelatedQueryMessage = {
  id: number;
  role: "user" | "assistant";
  text: string;
};

function answerRelatedQuery(prompt: string) {
  const query = prompt.toLowerCase();

  if (/\b(quote|estimate|cost|price|pricing|budget)\b/.test(query)) {
    return "Project costs depend on the scope, area, materials, and site conditions. Share your requirements through Contact to request an estimate.";
  }
  if (/\b(service|construction|interior|renovat|turnkey|commercial|residential)\b/.test(query)) {
    return "We handle residential and commercial construction, turnkey projects, interior design, and renovations. See our Services page for details.";
  }
  if (/\b(project|portfolio|completed|photos|pictures|work)\b/.test(query)) {
    return "You can browse completed work in our project portfolio. Visit Projects to explore the examples.";
  }
  if (/\b(contact|phone|call|office|location|address|where)\b/.test(query)) {
    return "Our office is in Chennai. Visit Contact for office details, phone, and enquiry options.";
  }
  if (/\b(time|timeline|duration|schedule|when|long)\b/.test(query)) {
    return "Project timelines depend on the scope, approvals, and materials. Contact us with your requirements for a realistic schedule.";
  }
  if (/^(hi|hello|hey)\b/.test(query)) {
    return "Hello! I can help with services, projects, estimates, and contacting our team. Ask a question or choose one of the suggestions.";
  }
  return "I can help with our services, projects, estimates, and contacting our team. Try a related question below, or contact us for a personal response.";
}

export function RelatedQueriesChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<RelatedQueryMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const nextMessageId = useRef(0);
  const typingTimer = useRef<number | null>(null);
  const messagesEnd = useRef<HTMLDivElement>(null);

  useEffect(() => () => {
    if (typingTimer.current !== null) window.clearTimeout(typingTimer.current);
  }, []);

  useEffect(() => {
    if (open) messagesEnd.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [isTyping, messages, open]);

  function sendQuery(prompt: string) {
    const text = prompt.trim();
    if (!text || isTyping) return;

    setMessages((current) => [...current, { id: nextMessageId.current++, role: "user", text }]);
    setInput("");
    setIsTyping(true);
    typingTimer.current = window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        { id: nextMessageId.current++, role: "assistant", text: answerRelatedQuery(text) },
      ]);
      setIsTyping(false);
      typingTimer.current = null;
    }, 750);
  }

  return (
    <div className="related-chat-widget">
      {open ? (
        <section
          id="related-queries-panel"
          className="related-chat-panel"
          role="dialog"
          aria-labelledby="related-queries-title"
        >
          <div className="related-chat-header">
            <div>
              <p>Grandeur Constructions</p>
              <h2 id="related-queries-title">Quick help</h2>
            </div>
            <button type="button" aria-label="Close quick help" onClick={() => setOpen(false)}>
              <X aria-hidden="true" />
            </button>
          </div>
          <div className="related-chat-body" role="log" aria-live="polite">
            <p className="related-chat-greeting">Hi! Ask a question or choose one below.</p>
            {messages.map((message) => (
              <p className={`related-chat-message related-chat-message-${message.role}`} key={message.id}>
                {message.text}
              </p>
            ))}
            {isTyping ? (
              <div className="related-chat-typing" role="status" aria-label="Assistant is typing">
                <span />
                <span />
                <span />
              </div>
            ) : null}
            <div ref={messagesEnd} />
          </div>
          <div className="related-chat-questions">
            {RELATED_QUERIES.map((query) => (
              <button
                type="button"
                key={query}
                disabled={isTyping}
                onClick={() => sendQuery(query)}
              >
                {query}
              </button>
            ))}
          </div>
          <form
            className="related-chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              sendQuery(input);
            }}
          >
            <input
              aria-label="Ask a question"
              placeholder="Type your question..."
              value={input}
              onChange={(event) => setInput(event.target.value)}
              disabled={isTyping}
            />
            <button type="submit" aria-label="Send question" disabled={!input.trim() || isTyping}>
              <Send aria-hidden="true" />
            </button>
          </form>
          <Link className="related-chat-contact" to="/contact" onClick={() => setOpen(false)}>
            Contact our team <span aria-hidden="true">→</span>
          </Link>
        </section>
      ) : null}
      <button
        type="button"
        className="related-chat-toggle"
        aria-label={open ? "Close quick help" : "Open quick help"}
        aria-expanded={open}
        aria-controls={open ? "related-queries-panel" : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X aria-hidden="true" /> : <Bot aria-hidden="true" />}
      </button>
    </div>
  );
}
