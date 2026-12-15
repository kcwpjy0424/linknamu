# 🌳 링크나무

내 모든 링크를 한 페이지에 모아 두고, 하나의 URL로 공유하는 서비스입니다.

## 시작하기

```bash
npm install
cp .env.example .env.local   # MONGODB_URI 입력 (없으면 클릭 수 집계만 꺼진 채로 동작)
npm run dev
```

http://localhost:3000 을 열어 확인하세요.

## 구조

| 경로 | 설명 |
| --- | --- |
| `src/data/profile.ts` | 프로필(이름·소개·사진)과 링크 목록 |
| `src/components/` | `ProfileHeader`, `LinkList`, `LinkCard` |
| `src/app/api/click/route.ts` | `POST` 클릭 수 +1, `GET` 링크별 클릭 수 조회 |
| `src/lib/mongodb.ts`, `src/lib/clicks.ts` | MongoDB Atlas 연결과 클릭 수 저장 |

## 배포 (Vercel)

Vercel 프로젝트의 Environment Variables에 `MONGODB_URI`(필요하면 `MONGODB_DB`)를 등록한 뒤 배포합니다.
