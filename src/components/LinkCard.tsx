"use client";

import type { LinkItem } from "@/types";

export default function LinkCard({ link }: { link: LinkItem }) {
  const handleClick = () => {
    // 클릭 집계는 실패해도 사용자의 링크 이동을 막지 않도록 fire-and-forget으로 처리.
    // keepalive를 사용해 페이지 이동 중에도 요청이 끊기지 않도록 함.
    fetch("/api/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ linkId: link.id }),
      keepalive: true,
    }).catch(() => {});
  };

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="relative flex w-full items-center justify-center rounded-xl border border-black/10 bg-white px-5 py-4 text-base font-medium text-foreground shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 dark:border-white/10 dark:bg-neutral-900"
    >
      {link.icon ? (
        <span aria-hidden className="absolute left-5 text-lg">
          {link.icon}
        </span>
      ) : null}
      <span>{link.label}</span>
    </a>
  );
}
