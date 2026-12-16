"use client";

import { Area, Email, Submit, Text, usePost } from "./fields";

export default function ContactForm() {
  const { onSubmit, ...state } = usePost("/api/contact", "Thank you. Your message has been sent.");
  return (
    <form onSubmit={onSubmit}>
      <div className="form-grid">
        <Text name="name" label="Name" required autoComplete="name" />
        <Email span="c3" />
        <Text name="phone" label="Phone" type="tel" autoComplete="tel" span="c3" />
        <Text name="subject" label="What is it about?" hint="For example: housing, English classes, sponsoring a family" />
        <Area name="message" label="Message" required rows={5} />
      </div>
      <Submit {...state} idle="Send message" busy="Sending" />
    </form>
  );
}
