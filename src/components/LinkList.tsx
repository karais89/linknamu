"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/types";
import LinkCard from "./LinkCard";

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 클릭 수 데이터가 도착하기 전까지는 빈 객체 → 카드에는 0회로 표시됨.
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    let cancelled = false;

    fetch("/api/click")
      .then((res) => (res.ok ? res.json() : Promise.reject(res)))
      .then((data: { counts?: Record<string, number> }) => {
        if (!cancelled && data?.counts) {
          setCounts(data.counts);
        }
      })
      .catch(() => {
        // 조회 실패 시 0회로 유지.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // 클릭 즉시 화면에도 반영되도록 로컬 상태를 낙관적으로 갱신.
  const handleLinkClick = (linkId: string) => {
    setCounts((prev) => ({ ...prev, [linkId]: (prev[linkId] ?? 0) + 1 }));
  };

  return (
    <ul className="flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} count={counts[link.id] ?? 0} onLinkClick={handleLinkClick} />
        </li>
      ))}
    </ul>
  );
}
