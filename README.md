# 링크나무

내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하는 Link in Bio 서비스입니다.

## 기술 스택

- Next.js 14 (App Router) / TypeScript
- Tailwind CSS
- MongoDB Atlas (링크 클릭 수 집계)

## 시작하기

1. 의존성 설치

   ```bash
   npm install
   ```

2. 환경 변수 설정

   `.env.local.example`을 복사해 `.env.local`을 만들고 MongoDB Atlas 연결 문자열을 입력합니다.

   ```bash
   cp .env.local.example .env.local
   ```

   `MONGODB_URI`가 없어도 페이지 자체는 정상적으로 뜨지만, 링크 클릭 시 `/api/click` 호출은
   실패합니다(클릭 이동 자체는 막지 않습니다).

3. 개발 서버 실행

   ```bash
   npm run dev
   ```

   [http://localhost:3000](http://localhost:3000) 에서 확인할 수 있습니다.

## 프로젝트 구조

```
src/
  app/
    api/click/route.ts   # 링크 클릭 수 집계 API (POST)
    layout.tsx            # 루트 레이아웃, 다크모드 FOUC 방지 스크립트
    page.tsx               # 메인(프로필 + 링크 목록) 페이지
  components/
    Profile.tsx             # 프로필(사진/이름/한 줄 소개)
    LinkCard.tsx             # 링크 카드 (클릭 시 집계 API 호출)
    LinkList.tsx             # 링크 카드 목록
    DarkModeToggle.tsx        # 다크모드 토글 버튼
  lib/
    links.ts                  # 프로필 및 링크 목록 데이터 (직접 수정해서 사용)
    mongodb.ts                 # MongoDB 커넥션 헬퍼
  types/
    index.ts                    # ProfileData, LinkItem 타입 정의
```

## 콘텐츠 수정하기

프로필과 링크 목록은 `src/lib/links.ts`에서 직접 수정합니다.

```ts
export const profile: ProfileData = {
  name: "이름",
  bio: "한 줄 소개",
  avatarUrl: "/profile-placeholder.svg", // public/ 아래 이미지로 교체 가능
};

export const links: LinkItem[] = [
  { id: "blog", label: "블로그", url: "https://example.com", icon: "📝" },
];
```

## 클릭 수 확인하기

클릭 수는 MongoDB의 `linkClicks` 컬렉션에 `{ linkId, count, updatedAt }` 형태로 저장됩니다.
별도 대시보드는 아직 없으므로 MongoDB Atlas 콘솔이나 `mongosh`로 직접 조회하세요.

## 배포

[Vercel](https://vercel.com/new)에 배포할 때 `MONGODB_URI`, `MONGODB_DB` 환경 변수를
프로젝트 설정의 Environment Variables에 등록해야 합니다.
