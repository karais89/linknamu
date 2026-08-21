"use client";

import type { LinkItem } from "@/types";

interface LinkCardProps {
  link: LinkItem;
  /** 이 링크의 현재 클릭 수. 아직 조회되지 않았다면 0. */
  count: number;
  /** 클릭 시 상위 컴포넌트에 알려 화면의 클릭 수를 즉시 갱신할 수 있도록 함. */
  onLinkClick?: (linkId: string) => void;
}

export default function LinkCard({ link, count, onLinkClick }: LinkCardProps) {
  const handleClick = () => {
    onLinkClick?.(link.id);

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
      className="relative flex w-full items-center justify-center rounded-2xl border border-white/60 bg-white/50 px-5 py-4 text-[15px] font-medium text-foreground shadow-[0_4px_20px_-4px_rgba(194,120,58,0.12)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/70 hover:shadow-[0_8px_26px_-6px_rgba(194,120,58,0.2)] active:translate-y-0 active:scale-[0.99] dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/20 dark:hover:bg-white/[0.1]"
    >
      {link.icon ? (
        <span aria-hidden className="absolute left-5 text-lg">
          {link.icon}
        </span>
      ) : null}
      <span>{link.label}</span>
      <span className="absolute right-5 text-xs font-normal tabular-nums text-foreground/50">
        {count}회
      </span>
    </a>
  );
}
