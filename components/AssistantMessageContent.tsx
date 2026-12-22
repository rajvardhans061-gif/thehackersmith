"use client";

import Link from "next/link";
import { Fragment, type ReactNode } from "react";

import { siteConfig } from "@/data/site-config";

const ALLOWED_INTERNAL_PREFIXES = [
  "/programs",
  "/enroll",
  "/about",
  "/testimonials",
  "/privacy-policy",
  "/terms",
  "/refund-policy",
];

function isSafeInternalPath(href: string): boolean {
  if (href === "/") return true;
  return ALLOWED_INTERNAL_PREFIXES.some(
    (prefix) =>
      href === prefix ||
      href.startsWith(`${prefix}/`) ||
      href.startsWith(`${prefix}?`)
  );
}

function isSafeExternalHref(href: string): boolean {
  if (href === `mailto:${siteConfig.contactEmail}`) return true;
  return href.startsWith(`https://wa.me/${siteConfig.whatsappNumber}`);
}

function renderSafeLink(
  href: string,
  label: string,
  key: string,
  onNavigate?: () => void
): ReactNode {
  if (isSafeInternalPath(href)) {
    return (
      <Link
        key={key}
        href={href}
        onClick={onNavigate}
        className="font-semibold text-guild-cobalt underline underline-offset-2 transition-colors hover:text-guild-cobalt-hover"
      >
        {label}
      </Link>
    );
  }

  if (isSafeExternalHref(href)) {
    const isMail = href.startsWith("mailto:");
    return (
      <a
        key={key}
        href={href}
        target={isMail ? undefined : "_blank"}
        rel={isMail ? undefined : "noopener noreferrer"}
        className="font-semibold text-guild-teal underline underline-offset-2 transition-colors hover:text-guild-ink"
      >
        {label}
      </a>
    );
  }

  return <Fragment key={key}>{label}</Fragment>;
}

const INLINE_TOKEN_RE =
  /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|https:\/\/wa\.me\/917415370530[^\s),.]*|mailto:training@thehackersmith\.com|training@thehackersmith\.com|\/(?:programs(?:\/[a-z-]+)?|enroll(?:\?intent=consultation|\?program=[a-z-]+)?|about|testimonials|privacy-policy|terms|refund-policy))/g;

function renderInlineTokens(
  text: string,
  keyPrefix: string,
  onNavigate?: () => void
): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  INLINE_TOKEN_RE.lastIndex = 0;
  while ((match = INLINE_TOKEN_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const tokenKey = `${keyPrefix}-${match.index}`;

    if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong key={tokenKey} className="font-semibold text-guild-ink">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("[")) {
      const mdMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (mdMatch) {
        nodes.push(
          renderSafeLink(mdMatch[2].trim(), mdMatch[1], tokenKey, onNavigate)
        );
      } else {
        nodes.push(token);
      }
    } else if (token === siteConfig.contactEmail) {
      nodes.push(
        renderSafeLink(`mailto:${token}`, token, tokenKey, onNavigate)
      );
    } else if (token.startsWith("mailto:") || token.startsWith("https://wa.me/")) {
      const label = token.startsWith("https://wa.me/")
        ? "WhatsApp (+91 74153 70530)"
        : siteConfig.contactEmail;
      nodes.push(renderSafeLink(token, label, tokenKey, onNavigate));
    } else {
      nodes.push(renderSafeLink(token, token, tokenKey, onNavigate));
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export default function AssistantMessageContent({
  content,
  onNavigate,
}: {
  content: string;
  onNavigate?: () => void;
}) {
  const blocks = content.trim().split(/\n{2,}/);

  return (
    <div className="space-y-2.5 text-[13.5px] leading-relaxed text-guild-ink">
      {blocks.map((block, blockIdx) => {
        const lines = block
          .split("\n")
          .map((l) => l.trimEnd())
          .filter((l) => l.trim().length > 0);

        if (lines.length === 0) return null;

        const isBulletList = lines.every((l) => /^\s*[-*•]\s+/.test(l));
        if (isBulletList) {
          return (
            <ul key={blockIdx} className="space-y-1.5 pl-4">
              {lines.map((line, lineIdx) => {
                const cleaned = line.replace(/^\s*[-*•]\s+/, "");
                return (
                  <li
                    key={lineIdx}
                    className="list-disc marker:text-guild-teal"
                  >
                    {renderInlineTokens(
                      cleaned,
                      `b${blockIdx}-l${lineIdx}`,
                      onNavigate
                    )}
                  </li>
                );
              })}
            </ul>
          );
        }

        const isNumberedList = lines.every((l) => /^\s*\d+[.)]\s+/.test(l));
        if (isNumberedList) {
          return (
            <ol key={blockIdx} className="space-y-1.5 pl-4">
              {lines.map((line, lineIdx) => {
                const cleaned = line.replace(/^\s*\d+[.)]\s+/, "");
                return (
                  <li
                    key={lineIdx}
                    className="list-decimal marker:font-mono marker:text-xs marker:text-guild-teal"
                  >
                    {renderInlineTokens(
                      cleaned,
                      `b${blockIdx}-n${lineIdx}`,
                      onNavigate
                    )}
                  </li>
                );
              })}
            </ol>
          );
        }

        return (
          <div key={blockIdx} className="space-y-1.5">
            {lines.map((line, lineIdx) => {
              const trimmed = line.trim();
              if (/^\s*[-*•]\s+/.test(trimmed)) {
                return (
                  <p key={lineIdx} className="flex items-start gap-2 pl-1">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-guild-teal"
                    />
                    <span>
                      {renderInlineTokens(
                        trimmed.replace(/^\s*[-*•]\s+/, ""),
                        `b${blockIdx}-m${lineIdx}`,
                        onNavigate
                      )}
                    </span>
                  </p>
                );
              }
              return (
                <p key={lineIdx}>
                  {renderInlineTokens(
                    trimmed.replace(/^#{1,4}\s+/, ""),
                    `b${blockIdx}-p${lineIdx}`,
                    onNavigate
                  )}
                </p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
