"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { buttonStyles } from "@/components/ui/Button";
import { profile } from "@/data/profile";

/** A form backend URL such as Formspree. Without one, the form hands the message to the visitor's email app. */
const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Status = "idle" | "sending" | "sent" | "drafted" | "failed";

const messages: Record<Status, string> = {
  idle: endpoint ? "" : "This opens your email app with the message ready to send.",
  sending: "Sending…",
  sent: "Your message is on its way. Thank you.",
  drafted: "Your email app should be open with the message ready. If it isn’t, write to the address on this page.",
  failed: "The message couldn’t be sent. Please try again, or write to the address on this page.",
};

const input =
  "mt-2 w-full rounded-[5px] border border-[#6b717c] bg-ink px-4 py-3 text-base text-paper transition-colors placeholder:text-fog hover:border-fog focus:border-volt-soft focus:outline-2 focus:outline-offset-0 focus:outline-volt-soft";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("company")) return; // filled only by bots

    if (!endpoint) {
      const subject = `Message from ${data.get("name")}`;
      const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("drafted");
      return;
    }

    setStatus("sending");
    data.delete("company");
    try {
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
      <label className="font-semibold text-paper">
        Name
        <input name="name" required autoComplete="name" maxLength={100} className={input} />
      </label>
      <label className="font-semibold text-paper">
        Email
        <input name="email" type="email" required autoComplete="email" maxLength={200} className={input} />
      </label>
      <label className="font-semibold text-paper sm:col-span-2">
        Message
        <textarea name="message" required minLength={10} maxLength={4000} rows={7} className={`${input} resize-y`} />
      </label>
      <label className="hidden" aria-hidden="true">
        Company
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "sending"} className={`${buttonStyles.primary} shrink-0 disabled:opacity-60`}>
          {endpoint ? "Send message" : "Write the email"}
          <ArrowRight aria-hidden="true" className="size-[1.15em] transition-transform duration-300 group-hover/btn:translate-x-0.5" />
        </button>
        <p role="status" className="text-[0.95rem] text-fog">
          {messages[status]}
        </p>
      </div>
    </form>
  );
}
