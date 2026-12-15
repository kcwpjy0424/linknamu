import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 원형 프로필 사진 */}
      <Image
        src={profile.imageUrl}
        alt={`${profile.name} 프로필 사진`}
        width={144}
        height={144}
        priority
        className="size-32 rounded-full object-cover ring-4 ring-white shadow-md sm:size-36"
      />
      {/* 이름 */}
      <h1 className="mt-5 text-2xl font-bold tracking-tight">{profile.name}</h1>
      {/* 한 줄 소개 */}
      <p className="mt-2 text-sm text-neutral-600">{profile.bio}</p>
    </header>
  );
}
