import type { ReactNode } from "react";

// Web, mailto:, tel: and site-internal links ("/…"). All open in the same
// tab, so visitors are not taken by surprise (and can always go back).
const LINK = /\[([^\]]+)\]\(((?:https?:\/\/|mailto:|tel:|\/)[^\s)]*)(?:\s+"[^"]*")?\)/g;

export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = LINK.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(
      <a
        key={match.index}
        href={match[2]}
        className="font-medium text-brand-600 underline underline-offset-4 hover:text-brand-700"
      >
        {match[1]}
      </a>,
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));

  return <>{parts}</>;
}