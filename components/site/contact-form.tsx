"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); const form = event.currentTarget; if (!form.reportValidity()) return; setFailed(false); setSent(true); form.reset(); }
  return sent ? <div className="glass-card form-message" role="status"><h2>message ready</h2><p>This form is a frontend preview. Email me at yatinx017@gmail.com to send your message.</p><button className="text-button" onClick={() => setSent(false)}>write another message</button></div> : <form className="glass-card contact-form" onSubmit={submit} onInvalid={() => setFailed(true)}>
    <label htmlFor="contact-name">name</label><input id="contact-name" name="name" autoComplete="name" required placeholder="your full name"/>
    <label htmlFor="contact-email">email</label><input id="contact-email" name="email" type="email" autoComplete="email" required placeholder="you@business.com"/>
    <label htmlFor="contact-message">message</label><textarea id="contact-message" name="message" required minLength={10} placeholder="Tell me about your website, timeline, or question."/>
    {failed && <p className="form-error" role="alert">Check the fields above and try again.</p>}<button className="button button-primary" type="submit">send message</button>
  </form>;
}
