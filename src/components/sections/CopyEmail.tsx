"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="mt-8 flex items-center gap-2">
      <a href={`mailto:${email}`} className="textlink text-lg font-semibold break-all sm:text-xl">
        {email}
      </a>
      <button type="button" onClick={copy} aria-label="Copy email address" className="grid size-11 shrink-0 place-items-center rounded-[5px] text-fog transition-colors hover:bg-slate hover:text-paper">
        {copied ? <Check aria-hidden="true" className="size-5 text-volt-soft" /> : <Copy aria-hidden="true" className="size-5" />}
      </button>
      <span role="status" className="text-[0.95rem] text-fog">
        {copied ? "Copied" : ""}
      </span>
    </div>
  );
}
