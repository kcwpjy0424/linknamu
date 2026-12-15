export type LinkItem = {
  id: string;
  title: string;
  url: string;
  description?: string;
};

export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

// TODO: 보여 주기용 더미 값입니다. 실제 내용으로 바꿔 주세요.
export const profile: Profile = {
  name: "홍길동",
  bio: "한 줄 소개가 들어갈 자리입니다",
  imageUrl: "/profile.svg",
};

// TODO: 더미 링크입니다. id는 클릭 수 집계의 키로 쓰이므로 정한 뒤에는 바꾸지 않는 편이 좋습니다.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
  { id: "blog", title: "Blog", url: "https://example.com/" },
];
