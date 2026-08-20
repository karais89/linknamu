import type { LinkItem, ProfileData } from "@/types";

/**
 * 프로필 및 링크 카드 데이터.
 * MVP 단계에서는 별도 관리자 화면 없이 이 파일을 직접 수정해 콘텐츠를 갱신합니다.
 */
export const profile: ProfileData = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  avatarUrl: "/profile.jpg",
};

export const links: LinkItem[] = [
  { id: "blog", label: "블로그", url: "https://example.com/blog", icon: "📝" },
  { id: "github", label: "GitHub", url: "https://github.com", icon: "💻" },
  { id: "instagram", label: "Instagram", url: "https://instagram.com", icon: "📸" },
  { id: "x", label: "X (Twitter)", url: "https://x.com", icon: "🐦" },
];
