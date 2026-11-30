"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

const MAILTO = "mailto:untalanjimueljean@gmail.com";
type State = "idle" | "sending" | "sent" | "error";

/** "contact me": opens a small mail form in a sheet over the page, styled like the CV viewer. */
export function ContactButton({ className = "cv-btn" }: { className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    }).catch(() => null);
    if (res?.ok) form.reset();
    setState(res?.ok ? "sent" : "error");
  }

  function close() {
    setOpen(false);
    if (state !== "sending") setState("idle");
  }

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)} aria-haspopup="dialog" data-sky-ignore>contact me ✉</button>
      <dialog
        ref={ref}
        className="cv-viewer contact-modal"
        aria-label="Contact"
        onClose={close}
        onClick={(e) => e.target === e.currentTarget && close()}
        data-sky-ignore
      >
        <header className="cv-viewer-bar">
          <span>send a note</span>
          <nav>
            <button type="button" className="ink-link" onClick={close} aria-label="Close contact form">close ×</button>
          </nav>
        </header>
        {state === "sent" ? (
          <p className="contact-done" role="status">✦ sent. I&apos;ll write back soon.</p>
        ) : (
          <form className="contact-form" onSubmit={send}>
            <label>name<input name="name" required maxLength={80} autoComplete="name" /></label>
            <label>email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
            <label>message<textarea name="message" required maxLength={4000} rows={6} /></label>
            {/* Honeypot: hidden from people and screen readers, filled only by bots. */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="contact-trap" />
            {state === "error" && (
              <p className="contact-error" role="alert">
                couldn&apos;t send that. try again, or <a className="ink-link" href={MAILTO}>email me directly</a>.
              </p>
            )}
            <button type="submit" className="cv-btn" disabled={state === "sending"}>
              {state === "sending" ? "sending…" : "send ✦"}
            </button>
          </form>
        )}
      </dialog>
    </>
  );
}
