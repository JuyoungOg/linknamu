export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 (예: "/profile.jpg"). 비워두면 이름 첫 글자가 표시됩니다. */
  imageUrl?: string;
};

// TODO: 본인 정보로 수정하세요.
export const profile: Profile = {
  name: "홍길동",
  bio: "웹 개발자 · 기록하는 사람",
};

export const links: LinkItem[] = [
  { id: "instagram", title: "Instagram", url: "https://instagram.com" },
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "blog", title: "블로그", url: "https://velog.io" },
  { id: "youtube", title: "YouTube", url: "https://youtube.com" },
];
