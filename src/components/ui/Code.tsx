import { highlight } from "@/lib/highlight";
import type { CodeLanguage } from "@/types";

export function Code({ source, language, className = "" }: { source: string; language: CodeLanguage; className?: string }) {
  return (
    <pre className={`font-mono text-[#b9c0d0] ${className}`}>
      <code>
        {highlight(source, language).map((t, i) =>
          t.kind === "plain" ? t.text : (
            <span key={i} className={`tok-${t.kind}`}>
              {t.text}
            </span>
          ),
        )}
      </code>
    </pre>
  );
}
