import { Suspense } from "react";
import { connection } from "next/server";
import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { links, profile } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";

// 클릭 수만 요청마다 새로 읽어 옵니다(프로필·카드는 정적으로 미리 렌더링).
async function LinksWithCounts() {
  await connection();
  // DB가 연결되지 않았으면 클릭 수를 표시하지 않습니다.
  const counts = process.env.MONGODB_URI ? await getClickCounts() : null;
  return <LinkList links={links} counts={counts} />;
}

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-7 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28">
      {/* 상단: 원형 프로필 사진 · 이름 · 한 줄 소개 */}
      <ProfileHeader profile={profile} />

      {/* 하단: 링크 카드 목록(세로 배치) */}
      <section className="mt-12 w-full sm:mt-14" aria-label="링크 카드 목록">
        <Suspense fallback={<LinkList links={links} counts={null} />}>
          <LinksWithCounts />
        </Suspense>
      </section>
    </main>
  );
}
