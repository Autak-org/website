import { documentTexts } from "@/content/document-texts";
import { RichText } from "@/components/ui/rich-text";

/**
 * Expandable text version of a PDF, placed below its download link. Renders
 * nothing if `src/content/document-texts.ts` has no text for the file.
 */
export function DocumentText({
  href,
  label,
  labelLang,
}: {
  href: string;
  label: string;
  /** Needed where the surrounding text is in another language than the page. */
  labelLang?: string;
}) {
  const document = documentTexts[href];
  if (!document) return null;

  return (
    <details className="mt-5 rounded-xl border border-ink-500 bg-white">
      <summary
        lang={labelLang}
        dir="auto"
        className="min-h-11 cursor-pointer rounded-xl px-4 py-3 text-sm font-semibold text-ink-900 hover:text-brand-600"
      >
        {label}
      </summary>
      <div
        lang={document.lang}
        dir="ltr"
        className="border-t border-ink-200 px-4 pt-1 pb-5 text-sm leading-relaxed text-ink-700"
      >
        {document.blocks.map((block, index) => {
          if (block.type === "heading") {
            return (
              <h3 key={index} className="mt-5 text-base font-bold text-ink-900">
                {block.text}
              </h3>
            );
          }
          if (block.type === "text") {
            return (
              <p key={index} className="mt-3">
                <RichText text={block.text} />
              </p>
            );
          }
          const List = block.type === "steps" ? "ol" : "ul";
          return (
            <List
              key={index}
              className={`mt-3 space-y-2 ps-5 ${block.type === "steps" ? "list-decimal" : "list-disc"}`}
            >
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </List>
          );
        })}
      </div>
    </details>
  );
}
