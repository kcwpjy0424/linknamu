export type LinkItem = {
  id: string;
  title: string;
  url: string;
  description?: string;
  /** 제목 앞에 붙는 이모지(장식용이라 화면 낭독기는 읽지 않음) */
  emoji?: string;
};

export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

// 사진은 public/ 폴더의 파일로, next/image가 표시 크기에 맞게 자동으로 줄여서 보여 줍니다.
export const profile: Profile = {
  name: "강창우",
  bio: "노는 사람 ; 요즘에는 AI 개발에 관심이 많아요",
  imageUrl: "/profile.jpg",
};

// id는 클릭 수 집계의 키로 쓰이므로 정한 뒤에는 바꾸지 않는 편이 좋습니다.
export const links: LinkItem[] = [
  { id: "github", emoji: "🐙", title: "깃허브", url: "https://github.com/kcwpjy0424" },
  { id: "blog", emoji: "📝", title: "블로그", url: "https://blog.naver.com/1life_10billion" },
  { id: "email", emoji: "📧", title: "이메일", url: "mailto:kcwpjy0424@gmail.com" },
];
