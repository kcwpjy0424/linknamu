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

export default function LinkCard({
  link,
  clicks,
  onClick,
}: {
  link: LinkItem;
  clicks: number;
  onClick?: () => void;
}) {
  // 웹 주소만 새 탭으로 엽니다. mailto: 등을 새 탭으로 열면 빈 탭이 남을 수 있습니다.
  const isWebUrl = /^https?:\/\//i.test(link.url);
  return (
    <a
      href={link.url}
      {...(isWebUrl && { target: "_blank", rel: "noopener noreferrer" })}
      onClick={() => {
        recordClick(link.id); // DB의 클릭 수 +1
        onClick?.(); // 화면의 숫자도 바로 +1
      }}
      className="relative flex w-full items-center justify-center rounded-2xl border border-white/70 bg-white/45 px-14 py-4 text-[0.9375rem] font-medium text-stone-700 shadow-glass backdrop-blur-md backdrop-saturate-150 transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-glass-hover focus-visible:ring-2 focus-visible:ring-orange-300/70 focus-visible:outline-none active:translate-y-0 active:bg-white/55 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <span className="truncate">
        {link.emoji && (
          <span aria-hidden="true" className="mr-2">
            {link.emoji}
          </span>
        )}
        {link.title}
      </span>
      {/* 클릭 수: 카드 오른쪽의 작은 글자(예: 42회) */}
      <span className="absolute right-5 text-xs font-normal text-stone-400 tabular-nums">
        <span className="sr-only">클릭 </span>
        {clicks.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
