"use client";

import type { LinkItem } from "@/data/profile";

function recordClick(linkId: string) {
  const body = JSON.stringify({ linkId });
  // 페이지를 떠나도 요청이 전송되도록 sendBeacon을 우선 사용합니다.
  if (typeof navigator !== "undefined" && navigator.sendBeacon) {
    navigator.sendBeacon("/api/click", new Blob([body], { type: "application/json" }));
    return;
  }
  fetch("/api/click", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {});
}

export default function LinkCard({ link, clicks }: { link: LinkItem; clicks?: number }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => recordClick(link.id)}
      className="relative flex w-full items-center justify-center rounded-xl border border-neutral-300 bg-white px-12 py-3.5 font-semibold shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md active:translate-y-0"
    >
      <span className="truncate">{link.title}</span>
      {typeof clicks === "number" && (
        <span
          className="absolute right-4 text-xs font-normal text-neutral-400"
          aria-label={`클릭 ${clicks}회`}
        >
          {clicks.toLocaleString()}
        </span>
      )}
    </a>
  );
}
