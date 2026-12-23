"use client";
import { useEffect, useRef, useState } from "react";

const GREETING =
  "Hi! I'm the assistant for ExcelDataCleaning.com. Ask me about Waheed's Excel, Word and data entry services, past projects, Excel tutoring or how to get a quote. You can ask in English or Urdu.";
const SUGGESTIONS = ["What services do you offer?", "Can you convert PDF files to Excel?", "Do you offer Excel tutoring?", "How do I get a quote?"];
const STORE = "edc-chat-v1";

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// Tiny, safe markdown: links, bold, bullet lists and paragraphs. Everything else is shown as plain text.
function renderMarkdown(md) {
  const inline = (t) =>
    escapeHtml(t)
      .replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]*)\)/g, (_, text, url) => {
        const ext = /^https?:\/\//.test(url) && !url.includes("exceldatacleaning.com");
        return `<a href="${url}"${ext ? ' target="_blank" rel="noopener"' : ""}>${text}</a>`;
      })
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  const out = [];
  let list = null;
  for (const raw of md.split("\n")) {
    const line = raw.trim();
    const li = line.match(/^[-*•]\s+(.*)/);
    if (li) { (list ||= []).push(`<li>${inline(li[1])}</li>`); continue; }
    if (list) { out.push(`<ul>${list.join("")}</ul>`); list = null; }
    if (line) out.push(`<p>${inline(line)}</p>`);
  }
  if (list) out.push(`<ul>${list.join("")}</ul>`);
  return out.join("");
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) || "null");
      if (Array.isArray(saved)) setMessages(saved);
    } catch {}
  }, []);

  useEffect(() => {
    try { sessionStorage.setItem(STORE, JSON.stringify(messages.slice(-20))); } catch {}
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, busy]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text) {
    const q = (text ?? input).trim();
    if (!q || busy) return;
    setInput("");
    const next = [...messages, { role: "user", content: q }];
    setMessages(next);
    setBusy(true);
    try {
      const res = await fetch("/api/chat/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.map(({ role, content }) => ({ role, content })) }),
      });
      const data = await res.json();
      setMessages([...next, { role: "assistant", content: data.reply || "Sorry, something went wrong. Please try again.", sources: data.sources || [] }]);
    } catch {
      setMessages([...next, { role: "assistant", content: "Sorry, I couldn't connect. Please check your internet connection and try again." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={`chat ${open ? "is-open" : ""}`}>
      {open && (
        <div className="chat-panel" role="dialog" aria-label="Chat with Waheed's website assistant">
          <header className="chat-head">
            <img src="/images/waheed-arshad.webp" alt="" width="36" height="36" />
            <div>
              <strong>Ask about Excel Data Cleaning</strong>
              <span>Answers come from this website</span>
            </div>
            <button className="chat-x" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
          </header>

          <div className="chat-list" ref={listRef} aria-live="polite">
            <div className="chat-msg bot"><p>{GREETING}</p></div>
            {messages.length === 0 && (
              <div className="chat-chips">
                {SUGGESTIONS.map((s) => <button key={s} onClick={() => send(s)}>{s}</button>)}
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.role === "user" ? "me" : "bot"}`}>
                {m.role === "user" ? <p>{m.content}</p> : <div dangerouslySetInnerHTML={{ __html: renderMarkdown(m.content) }} />}
                {m.sources?.length > 0 && (
                  <div className="chat-src">
                    Related: {m.sources.map((s, j) => <a key={j} href={s.url}>{s.title}</a>)}
                  </div>
                )}
              </div>
            ))}
            {busy && <div className="chat-msg bot chat-typing" aria-label="Assistant is typing"><i /><i /><i /></div>}
          </div>

          <form className="chat-form" onSubmit={(e) => { e.preventDefault(); send(); }}>
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              maxLength={600}
              placeholder="Type your question…"
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
              aria-label="Your question"
            />
            <button type="submit" disabled={busy || !input.trim()}>Send</button>
          </form>
          <p className="chat-note">AI answers can be wrong. Please don't share passwords or confidential data here.</p>
        </div>
      )}
      <button className="chat-fab" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close chat" : "Open chat"}>
        {open ? (
          <span className="chat-close" aria-hidden="true">×</span>
        ) : (
          <>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6c-.5.4-1.3 0-1.3-.6V16A2.5 2.5 0 0 1 4 13.5z" fill="currentColor" /></svg>
            <span className="chat-label">Ask a question</span>
          </>
        )}
      </button>
    </div>
  );
}
