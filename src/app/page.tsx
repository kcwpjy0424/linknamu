import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { links, profile } from "@/data/profile";

// 페이지는 정적으로 미리 만들어 두고, 클릭 수는 브라우저에서 /api/click으로 따로 가져옵니다.
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-7 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28">
      {/* 상단: 원형 프로필 사진 · 이름 · 한 줄 소개 */}
      <ProfileHeader profile={profile} />

      {/* 하단: 링크 카드 목록(세로 배치) */}
      <section className="mt-12 w-full sm:mt-14" aria-label="링크 카드 목록">
        <LinkList links={links} />
      </section>
    </main>
  );
}
