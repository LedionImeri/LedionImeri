import type { CodeLanguage } from "@/types";

export type TokenKind = "plain" | "comment" | "string" | "keyword" | "variable" | "number" | "call";
export interface Token {
  kind: TokenKind;
  text: string;
}

const KEYWORDS: Record<CodeLanguage, string> = {
  php: "function|return|if|else|elseif|foreach|for|while|continue|break|throw|new|try|catch|array|string|int|bool|float|as|true|false|null|require_once",
  ts: "function|return|const|let|if|else|while|for|of|new|type|interface|export|import|from|true|false|null",
  sql: "CREATE|TABLE|INT|UNSIGNED|AUTO_INCREMENT|PRIMARY|KEY|NOT|NULL|ENUM|DEFAULT|DATETIME|CURRENT_TIMESTAMP|UNIQUE",
  cs: "public|private|static|void|string|bool|return|if|new|var|class|event|readonly",
};

/** A small tokenizer for short excerpts. Not a parser, and it doesn't need to be. */
export function highlight(source: string, language: CodeLanguage): Token[] {
  const pattern = new RegExp(
    [
      "(?<comment>\\/\\*[\\s\\S]*?\\*\\/|\\/\\/[^\\n]*|--[^\\n]*)",
      "(?<string>'(?:\\\\.|[^'\\\\])*'|\"(?:\\\\.|[^\"\\\\])*\")",
      "(?<variable>\\$\\w+)",
      `(?<keyword>\\b(?:${KEYWORDS[language]})\\b)`,
      "(?<number>\\b\\d+(?:\\.\\d+)?\\b)",
      "(?<call>\\b[A-Za-z_]\\w*(?=\\())",
    ].join("|"),
    "g",
  );
  const tokens: Token[] = [];
  let last = 0;
  for (const m of source.matchAll(pattern)) {
    if (m.index > last) tokens.push({ kind: "plain", text: source.slice(last, m.index) });
    const kind = (Object.entries(m.groups ?? {}).find(([, v]) => v !== undefined)?.[0] ?? "plain") as TokenKind;
    tokens.push({ kind, text: m[0] });
    last = m.index + m[0].length;
  }
  if (last < source.length) tokens.push({ kind: "plain", text: source.slice(last) });
  return tokens;
}
