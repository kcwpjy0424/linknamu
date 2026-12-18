import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 원형 프로필 사진: 흰색→살구색 테두리와 따뜻한 그림자로 살짝 떠 보이게 */}
      <div className="rounded-full bg-linear-to-b from-white to-orange-100 p-1.5 shadow-avatar">
        <Image
          src={profile.imageUrl}
          alt={`${profile.name} 프로필 사진`}
          width={128}
          height={128}
          priority
          className="size-28 rounded-full object-cover sm:size-32"
        />
      </div>
      {/* 이름 */}
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-stone-800">{profile.name}</h1>
      {/* 한 줄 소개: 한글 단어가 중간에 끊기지 않고 줄이 고르게 나뉘도록 */}
      <p className="mt-2.5 max-w-xs text-[0.9375rem] leading-relaxed text-balance break-keep text-stone-500">
        {profile.bio}
      </p>
    </header>
  );
}
