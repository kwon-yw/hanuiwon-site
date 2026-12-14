# 한의원 소개 페이지 (React SPA · 3개 언어)

Vite + React + react-router. Cloudflare Pages 배포, 티스토리 블로그 자동 연동,
계절/이벤트 팝업. 백엔드 없음.

## 기기 대응

고정 브레이크포인트 대신 유동 그리드(`auto-fit` + `minmax`)와 `clamp()` 사용 —
아이폰(SE~프로맥스), 아이패드, 갤럭시, **폴드/플립이 펼쳐지는 임의 폭(280~760px)**에서도
연속적으로 재배치됩니다. 노치/펀치홀 기기는 `safe-area-inset` 대응.

## 구조

```
index.html               Vite 진입점
public/favicon.svg
src/
  main.jsx               React 마운트 + HashRouter
  App.jsx                언어 감지 + 섹션 조립
  i18n.js                content JSON 로드 + 날짜 포맷
  utils.js               팝업 상태/선택/스크롤 로직
  styles.css             유동 반응형 스타일
  content/{ko,zh,ja}.json    언어별 문구 — 여기만 고치면 3벌 유지
  data/popups.json       팝업 + 이벤트 목록 (단일 소스)
  data/posts.json        티스토리 동기화 산출물 (자동 생성 — 손으로 고치지 말 것)
  components/            Header Hero Intro Services Events Blog Visit Footer Popup
tistory-config.json      블로그 이름 + 특정 글 ID 목록
scripts/tistory_sync.py  티스토리 → src/data/posts.json 동기화
.github/workflows/
  tistory-sync.yml       12시간마다 블로그 동기화 + 커밋
  deploy.yml             main 푸시 → 빌드 → GitHub Pages 배포
```

라우팅: 해시 기반 SPA — `/#/` 한국어 · `/#/zh` 중국어 · `/#/ja` 일본어
(서버 설정 불필요 → GitHub Pages·Cloudflare Pages 모두 그대로 동작)

팝업/이벤트 링크: `#clinic`처럼 `#`으로 시작하면 페이지 내 섹션 스크롤,
그 외면 외부 URL(새 탭).

## 채워야 할 것 (샘플 값 전부 교체)

1. **진료실 정보**: `src/content/*.json` 3개 — 이름(brand), 원장, 주소, 전화, 진료시간, 소개 문구
2. **링크** (`src/content/*.json` 의 `links`):
   - `consult` — 카카오 오픈채팅 (`https://open.kakao.com/o/...`)
   - `reserve` — 네이버 스토어 예약 페이지
   - `blog` — 티스토리 블로그 주소
3. **블로그 연동**: `tistory-config.json` 의 `blogName` (예: `myblog.tistory.com` → `myblog`)
   - 특정 글만: `posts.ids: [12345, 12346]`
   - 최신 N개: `posts.ids: []` + `posts.latest: 6`
4. **이미지**: 원장 사진·인테리어·팝업 이미지 → `public/images/` 에 넣고 경로 수정

## 로컬 실행

```bash
cd hanuiwon-site
npm install       # 최초 1회
npm run dev       # http://localhost:5173
npm run build     # dist/ 산출
npm run preview   # 빌드 결과 확인 (http://localhost:8123)
```

## GitHub Pages 배포 (현재 — 프라이빗 레포)

1. `gh repo create kwon-yw/hanuiwon-site --private` (한 번만)
2. main 에 push 하면 `deploy.yml` 이 자동 빌드 + 배포
3. 사이트: `https://kwon-yw.github.io/hanuiwon-site/`
   — **프라이빗 레포라 로그인한 본인만 열람 가능** (환자 공개는 아래 CF Pages)

## Cloudflare Pages 로 공개 전환 (나중에)

1. Cloudflare Workers & Pages → Pages → 이 GitHub 리포 연결 (프라이빗 레포 OK)
2. Build command `npm run build`, Output directory `dist`
3. 커스텀 도메인 연결(무료) — 해시 라우팅이라 추가 서버 설정 불필요
4. 전환 후 GitHub Pages 배포는 비활성화 (둘 중 하나로)

## 팝업/이벤트 운영

`src/data/popups.json` 에 항목 추가:

```json
{
  "id": "winter-2026",
  "title": "연말 진료 안내",
  "image": "/images/popups/winter.png",
  "link": "/#clinic",
  "start": "2026-12-20",
  "end": "2027-01-10",
  "priority": 10,
  "hideDays": 3
}
```

- `start`~`end` 기간 안이면 메인 팝업 + 이벤트 섹션 카드 동시 표시
- `priority` 높은 것 하나만 팝업, `hideDays`: 닫은 뒤 N일 재표시 금지
- 이미지 없으면 제목 텍스트 플레이스홀더
- 커밋+push 하면 Cloudflare 자동 재배포 (보통 1분 내)

## 언어 추가/수정

`src/content/ko.json` 을 기준으로 zh/ja 같은 키 구조. 번역 교체는 AI에게 부탁.
