"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";

const INTERNAL_ROUTE_PATTERN = /^(\/(?:about|projects(?:\/[a-z0-9-]+)?|contact|order-project|assistant)?)$/;

/**
 * Renders inline tokens (**bold**, *italic*, `code`, and safe internal route links)
 * without using dangerouslySetInnerHTML.
 */
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const tokenRegex =
    /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`|\(\/(?:about|projects(?:\/[a-z0-9-]+)?|contact|order-project|assistant)\))/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, index) => {
    const key = `${keyPrefix}-${index}`;

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={key} className="font-semibold text-[#f1f6f9]">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={key} className="italic text-[#d5e3ea]">
          {part.slice(1, -1)}
        </em>
      );
    }

    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      const code = part.slice(1, -1);
      if (INTERNAL_ROUTE_PATTERN.test(code)) {
        return (
          <Link
            key={key}
            href={code}
            dir="ltr"
            className="mx-0.5 inline-block rounded-md border border-[#34dbe6]/25 bg-[#34dbe6]/[0.08] px-1.5 py-px font-mono text-[0.82em] font-medium text-[#8fcad6] transition-colors hover:border-[#34dbe6]/45 hover:bg-[#34dbe6]/[0.14] hover:text-white"
          >
            {code}
          </Link>
        );
      }

      return (
        <code
          key={key}
          dir="ltr"
          className="mx-0.5 inline-block break-all rounded-md border border-white/[0.08] bg-white/[0.06] px-1 py-px font-mono text-[0.78em] text-[#cde3ea] sm:break-normal sm:px-1.5 sm:text-[0.82em]"
        >
          {code}
        </code>
      );
    }

    if (part.startsWith("(/") && part.endsWith(")")) {
      const path = part.slice(1, -1);
      if (INTERNAL_ROUTE_PATTERN.test(path)) {
        return (
          <span key={key}>
            (
            <Link
              href={path}
              dir="ltr"
              className="mx-0.5 inline-block text-[#8fcad6] underline decoration-[#34dbe6]/35 underline-offset-4 transition-colors hover:text-white"
            >
              {path}
            </Link>
            )
          </span>
        );
      }
    }

    return part;
  });
}

function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failures silently.
    }
  };

  return (
    <div
      dir="ltr"
      className="my-2.5 overflow-hidden rounded-xl border border-white/[0.08] bg-[#0e161f] md:my-3"
    >
      <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.02] px-3 py-1.5 md:px-3.5 md:py-2">
        <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#8ea3af] md:text-[11px]">
          {language || "code"}
        </span>
        <button
          type="button"
          onClick={() => void handleCopy()}
          dir="rtl"
          className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10.5px] text-[#8ea3af] transition-colors hover:bg-white/[0.06] hover:text-[#eef4f7] md:text-[11px]"
        >
          {copied ? "کپی شد" : "کپی کد"}
        </button>
      </div>
      <pre className="overflow-x-auto p-3 text-[0.75rem] leading-[1.6] text-[#d6e4eb] md:p-3.5 md:text-[0.8125rem] md:leading-6">
        <code className="font-mono">{code}</code>
      </pre>
    </div>
  );
}

type Segment =
  | { type: "code"; language: string; content: string }
  | { type: "text"; content: string };

function splitCodeFences(raw: string): Segment[] {
  const fenceRegex = /```([\w+-]*)\n([\s\S]*?)```/g;
  const segments: Segment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = fenceRegex.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: "text",
        content: raw.slice(lastIndex, match.index),
      });
    }

    segments.push({
      type: "code",
      language: match[1] ?? "",
      content: (match[2] ?? "").replace(/\n$/, ""),
    });

    lastIndex = fenceRegex.lastIndex;
  }

  if (lastIndex < raw.length) {
    segments.push({
      type: "text",
      content: raw.slice(lastIndex),
    });
  }

  return segments;
}

function TextBlocks({ content, keyPrefix }: { content: string; keyPrefix: string }) {
  const blocks = content.split(/\n{2,}/);

  return (
    <>
      {blocks.map((block, blockIndex) => {
        const trimmedBlock = block.trim();
        if (!trimmedBlock) return null;

        const lines = trimmedBlock
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean);

        if (lines.length === 0) return null;

        // Heading (#, ##, ###)
        if (lines.length === 1) {
          const headingMatch = lines[0].match(/^(#{1,3})\s+(.*)$/);
          if (headingMatch) {
            const level = headingMatch[1].length;
            const headingText = headingMatch[2];
            const className =
              level === 1
                ? "pt-1.5 text-[0.975rem] font-bold leading-6 text-[#f1f6f9] sm:pt-2 sm:text-[1.02rem] md:text-[1.0625rem] md:leading-7"
                : level === 2
                  ? "pt-1 text-[0.925rem] font-semibold leading-6 text-[#eef4f7] sm:pt-1.5 sm:text-[0.96rem] md:text-[1rem] md:leading-7"
                  : "pt-0.5 text-[0.885rem] font-semibold leading-6 text-[#e4eef3] sm:pt-1 sm:text-[0.92rem] md:text-[0.95rem] md:leading-7";

            return (
              <h3 key={`${keyPrefix}-h-${blockIndex}`} className={className}>
                {renderInline(headingText, `${keyPrefix}-h-${blockIndex}`)}
              </h3>
            );
          }
        }

        // Blockquote
        const isQuote = lines.every((line) => /^>\s?/.test(line));
        if (isQuote) {
          return (
            <blockquote
              key={`${keyPrefix}-q-${blockIndex}`}
              className="border-r-2 border-[#34dbe6]/45 pr-3 text-[0.84rem] leading-[1.75] text-[#c0d1da] sm:pr-3.5 sm:text-[0.89rem] md:text-[0.92rem] md:leading-[1.85]"
            >
              {lines.map((line, lineIndex) => (
                <p key={`${keyPrefix}-ql-${blockIndex}-${lineIndex}`}>
                  {renderInline(
                    line.replace(/^>\s?/, ""),
                    `${keyPrefix}-ql-${blockIndex}-${lineIndex}`
                  )}
                </p>
              ))}
            </blockquote>
          );
        }

        // Bullet list
        const isBulletList = lines.every((line) => /^[-*•]\s+/.test(line));
        if (isBulletList) {
          return (
            <ul key={`${keyPrefix}-ul-${blockIndex}`} className="space-y-1.5 pr-0.5 md:space-y-2">
              {lines.map((line, lineIndex) => {
                const text = line.replace(/^[-*•]\s+/, "");
                return (
                  <li
                    key={`${keyPrefix}-li-${blockIndex}-${lineIndex}`}
                    className="flex items-start gap-2 md:gap-2.5"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.68rem] h-[4.5px] w-[4.5px] shrink-0 rounded-full bg-[#34dbe6]/75 md:mt-[0.76rem] md:h-[5px] md:w-[5px]"
                    />
                    <span className="min-w-0 flex-1">
                      {renderInline(text, `${keyPrefix}-li-${blockIndex}-${lineIndex}`)}
                    </span>
                  </li>
                );
              })}
            </ul>
          );
        }

        // Ordered list
        const isOrderedList = lines.every((line) => /^\d+[.)]\s+/.test(line));
        if (isOrderedList) {
          return (
            <ol key={`${keyPrefix}-ol-${blockIndex}`} className="space-y-1.5 pr-0.5 md:space-y-2">
              {lines.map((line, lineIndex) => {
                const match = line.match(/^(\d+[.)])\s+(.*)$/);
                const marker = match?.[1] ?? `${lineIndex + 1}.`;
                const text = match?.[2] ?? line;
                return (
                  <li
                    key={`${keyPrefix}-oli-${blockIndex}-${lineIndex}`}
                    className="flex items-start gap-2 md:gap-2.5"
                  >
                    <span className="mt-px shrink-0 text-[0.8125rem] font-semibold tabular-nums text-[#8fcad6] md:text-[0.875rem]">
                      {marker}
                    </span>
                    <span className="min-w-0 flex-1">
                      {renderInline(text, `${keyPrefix}-oli-${blockIndex}-${lineIndex}`)}
                    </span>
                  </li>
                );
              })}
            </ol>
          );
        }

        // Mixed block (e.g., heading followed by list or paragraph lines)
        const hasHeadingOrList = lines.some(
          (line) => /^#{1,3}\s+/.test(line) || /^[-*•]\s+/.test(line)
        );
        if (hasHeadingOrList) {
          return (
            <div key={`${keyPrefix}-mx-${blockIndex}`} className="space-y-1.5 md:space-y-2">
              {lines.map((line, lineIndex) => {
                const headingMatch = line.match(/^(#{1,3})\s+(.*)$/);
                if (headingMatch) {
                  return (
                    <h3
                      key={`${keyPrefix}-mh-${blockIndex}-${lineIndex}`}
                      className="pt-0.5 text-[0.9rem] font-semibold leading-6 text-[#eef4f7] sm:pt-1 sm:text-[0.94rem] md:text-[0.975rem] md:leading-7"
                    >
                      {renderInline(
                        headingMatch[2],
                        `${keyPrefix}-mh-${blockIndex}-${lineIndex}`
                      )}
                    </h3>
                  );
                }

                if (/^[-*•]\s+/.test(line)) {
                  return (
                    <div
                      key={`${keyPrefix}-ml-${blockIndex}-${lineIndex}`}
                      className="flex items-start gap-2 pr-0.5 md:gap-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.68rem] h-[4.5px] w-[4.5px] shrink-0 rounded-full bg-[#34dbe6]/75 md:mt-[0.76rem] md:h-[5px] md:w-[5px]"
                      />
                      <span className="min-w-0 flex-1">
                        {renderInline(
                          line.replace(/^[-*•]\s+/, ""),
                          `${keyPrefix}-ml-${blockIndex}-${lineIndex}`
                        )}
                      </span>
                    </div>
                  );
                }

                return (
                  <p key={`${keyPrefix}-mp-${blockIndex}-${lineIndex}`}>
                    {renderInline(line, `${keyPrefix}-mp-${blockIndex}-${lineIndex}`)}
                  </p>
                );
              })}
            </div>
          );
        }

        return (
          <p
            key={`${keyPrefix}-p-${blockIndex}`}
            className="whitespace-pre-wrap break-words"
          >
            {lines.map((line, lineIndex) => (
              <span key={`${keyPrefix}-ln-${blockIndex}-${lineIndex}`}>
                {lineIndex > 0 && <br />}
                {renderInline(line, `${keyPrefix}-ln-${blockIndex}-${lineIndex}`)}
              </span>
            ))}
          </p>
        );
      })}
    </>
  );
}

type MessageContentProps = {
  content: string;
};

export default function MessageContent({ content }: MessageContentProps) {
  const segments = splitCodeFences(content);

  return (
    <div className="space-y-2.5 text-[0.875rem] leading-[1.78] text-[#dce6ec] sm:space-y-3 sm:text-[0.91rem] sm:leading-[1.85] md:space-y-3.5 md:text-[0.95rem] md:leading-[1.92]">
      {segments.map((segment, index) =>
        segment.type === "code" ? (
          <CodeBlock
            key={`code-${index}`}
            language={segment.language}
            code={segment.content}
          />
        ) : (
          <TextBlocks key={`text-${index}`} content={segment.content} keyPrefix={`seg-${index}`} />
        )
      )}
    </div>
  );
}
