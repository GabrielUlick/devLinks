import type { ReactNode } from "react";

/** Renders the markdown-ish longDescription (## headings, - bullets, **bold**) as semantic HTML instead of raw text. */
function renderInline(text: string): ReactNode[] {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>
  );
}

export function LongDescription({ text, className = "" }: { text: string; className?: string }) {
  const lines = text.split("\n");
  const blocks: ReactNode[] = [];
  let listKey = 0;

  lines.forEach((rawLine, i) => {
    const line = rawLine.trim();
    if (!line) return;
    if (line.startsWith("## ")) {
      blocks.push(
        <h2 key={i} className="mb-4 mt-8 font-display text-2xl font-bold text-[var(--fg-primary)] first:mt-0">
          {renderInline(line.slice(3))}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      blocks.push(
        <h3 key={i} className="mb-3 mt-6 font-display text-lg font-bold text-[var(--fg-primary)] first:mt-0">
          {renderInline(line.slice(4))}
        </h3>
      );
    } else if (line.startsWith("- ") || line.startsWith("* ")) {
      const items: string[] = [line.slice(2)];
      let j = i + 1;
      while (j < lines.length) {
        const next = lines[j].trim();
        if (next.startsWith("- ") || next.startsWith("* ")) {
          items.push(next.slice(2));
          j++;
        } else break;
      }
      const key = `list-${listKey++}`;
      blocks.push(
        <ul key={key} className="mb-6 list-disc space-y-2 pl-6">
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">{renderInline(item)}</li>
          ))}
        </ul>
      );
      lines.splice(i + 1, items.length - 1);
    } else {
      blocks.push(
        <p key={i} className="mb-4 leading-relaxed last:mb-0">
          {renderInline(line)}
        </p>
      );
    }
  });

  return <div className={className}>{blocks}</div>;
}
