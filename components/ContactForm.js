"use client";
import { useState } from "react";
import site, { waLink } from "../site.config";

// Messages are delivered to your inbox by Web3Forms (web3forms.com), so the site needs no mail server.
export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [last, setLast] = useState(null); // the message that failed, for the email fallback
  const [reason, setReason] = useState(""); // error text from Web3Forms, shown small for troubleshooting

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) return; // spam bot filled the hidden field
    setStatus("sending");
    setLast(data);
    setReason("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `Website message from ${data.name || data.email}`,
          from_name: "exceldatacleaning.com",
          name: data.name || "(not given)",
          email: data.email,
          replyto: data.email,
          message: data.message,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || `HTTP ${res.status}`);
      setStatus("sent");
      form.reset();
    } catch (err) {
      setReason(err && err.message ? String(err.message) : "Network error");
      setStatus("error");
    }
  }

  const mailto = last
    ? `mailto:${site.email}?subject=${encodeURIComponent(`Website message from ${last.name || last.email}`)}&body=${encodeURIComponent(
        `${last.message}\n\n${last.name || ""}\n${last.email}`
      )}`
    : `mailto:${site.email}`;

  if (status === "sent") {
    return (
      <div className="form-done" role="status">
        <h3>Thanks, your message is on its way.</h3>
        <p>I usually reply within a few hours. For anything urgent, WhatsApp is fastest.</p>
        <button type="button" className="btn ghost" onClick={() => setStatus("idle")}>Send another message</button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <h3>Send a message</h3>
      <label>
        <span>Name</span>
        <input type="text" name="name" autoComplete="name" />
      </label>
      <label>
        <span>Email <b className="req" aria-hidden="true">*</b></span>
        <input type="email" name="email" autoComplete="email" required aria-required="true" />
      </label>
      <label>
        <span>Message <b className="req" aria-hidden="true">*</b></span>
        <textarea name="message" rows={6} required aria-required="true" />
      </label>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />
      <p className="form-hint"><b className="req">*</b> Required</p>
      <p className="form-hint">
        Have a file to share? Send it on <a href={waLink()} target="_blank" rel="noopener">WhatsApp</a> or email it to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "error" && (
        <div className="form-error" role="alert">
          <p>The message couldn&apos;t be sent. Your text is still in the form, so nothing is lost.</p>
          <a className="btn ghost" href={mailto}>Send it by email instead</a>
          {reason && <p className="form-reason">Reason: {reason}</p>}
        </div>
      )}
    </form>
  );
}
