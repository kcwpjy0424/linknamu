"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "@/components/LinkCard";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 서버에서 받아 온 클릭 수. 받기 전에는 비어 있어 모든 카드가 0회로 보입니다.
  const [fetched, setFetched] = useState<Counts>({});
  // 이 화면에서 방금 누른 횟수. 서버 값이 늦게 도착해도 덮어쓰이지 않도록 따로 셉니다.
  const [added, setAdded] = useState<Counts>({});

  // 페이지가 열리면 모든 링크의 클릭 수를 한 번에 가져옵니다.
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/click", { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { counts?: Counts } | null) => {
        if (data?.counts) setFetched(data.counts);
      })
      .catch(() => {}); // 실패하면 0회를 그대로 둡니다.
    return () => controller.abort();
  }, []);

  function handleClick(linkId: string) {
    setAdded((prev) => ({ ...prev, [linkId]: (prev[linkId] ?? 0) + 1 }));
  }

  return (
    <ul className="flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            clicks={(fetched[link.id] ?? 0) + (added[link.id] ?? 0)}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
