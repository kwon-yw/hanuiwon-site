# 로담한의원 홍대신촌점 소개 페이지 (React SPA · 3개 언어)

Vite + React + react-router. GitHub Pages 배포(현재), 유튜브 자동 연동,
계절/이벤트 팝업. 백엔드 없음.

## 기기 대응

고정 브레이크포인트 대신 유동 그리드(`auto-fit` + `minmax`)와 `clamp()` 사용 —
아이폰, 아이패드, 갤럭시, **폴드/플립이 펼쳐지는 임의 폭(280~760px)**에서도
연속적으로 재배치됩니다. 노치/펀치홀 기기는 `safe-area-inset` 대응.

## 구조

```
index.html               Vite 진입점
public/favicon.svg
public/images/           hero-poster.jpg + doctor1/2.jpg, intro.jpg (실제 사진 대기)
src/
  main.jsx               React 마운트 + HashRouter
  App.jsx                언어 감지 + 섹션 조립
  i18n.js                content JSON 로드 + 날짜 포맷
  utils.js               팝업 상태/선택/스크롤 로직
  styles.css             유동 반응형 스타일
  content/{ko,zh,ja}.json    언어별 문구 — 여기만 고치면 3벌 유지
  data/popups.json       팝업 + 이벤트 목록 (단일 소스)
  data/videos.json       유튜브 동기화 산출물 (자동 생성 — 손으로 고치지 말 것)
  components/
    Hero.jsx             영상/포스터 + 파티클 + 카피 크로스페이드
    Intro.jsx            소개 + 원장 2명 카드
    Services.jsx         진료 카드
    Events.jsx           이벤트 (popups.json)
    YouTube.jsx          유튜브 영상 카드 (videos.json)
    Visit.jsx            오시는 길
    QuickFloat.jsx       우측하단 플로팅 (카톡 + 네이버예약)
    Popup.jsx            스케줄 팝업
    Header.jsx Hero.jsx Footer.jsx
youtube-config.json      채널 ID + 가져올 영상 수
scripts/youtube_sync.py  유튜브 RSS → src/data/videos.json 동기화
.github/workflows/
  youtube-sync.yml       12시간마다 영상 동기화 + 커밋
  deploy.yml             main 푸시 → 빌드 → GitHub Pages 배포
```

라우팅: 해시 기반 SPA — `/#/` 한국어 · `/#/zh` 중국어 · `/#/ja` 일본어

## 채워야 할 것

- **사진** (코드 배선 완료, 파일만 대기):
  - `public/images/doctor1.jpg` — 정상우 대표원장
  - `public/images/doctor2.jpg` — 강창훈 원장
  - `public/images/intro.jpg` — 원장 2인 또는 내부 사진
  - (hero-poster.jpg는 AI 생성 이미지 사용 중)
- **팝업/이벤트**: `src/data/popups.json` 에 항목 추가 (아래 참조)

## 로컬 실행

```bash
cd hanuiwon-site
npm install       # 최초 1회
npm run dev       # http://localhost:5173
npm run build     # dist/ 산출
npm run preview   # http://localhost:8123
```

## GitHub Pages (현재)

- main push 시 `deploy.yml` 자동 빌드 + 배포
- 사이트: `https://kwon-yw.github.io/hanuiwon-site/` (공개)
- **주의**: `base: './'` + 상대경로 이미지가 GH Pages 서브경로(`/hanuiwon-site/`) 대응 —
  절대경로(`/images/...`)로 쓰면 404

## Cloudflare Pages로 공개 전환 (나중에, 커스텀 도메인)

1. Cloudflare Workers & Pages → Pages → 이 GitHub 리포 연결
2. Build command `npm run build`, Output directory `dist`
3. 커스텀 도메인 연결(무료) — 해시 라우팅이라 추가 서버 설정 불필요

## 팝업/이벤트 운영

`src/data/popups.json` 에 항목 추가:

```json
{
  "id": "winter-2026",
  "title": "연말 진료 안내",
  "image": "images/popups/winter.png",
  "link": "#clinic",
  "start": "2026-12-20",
  "end": "2027-01-10",
  "priority": 10,
  "hideDays": 3
}
```

- `start`~`end` 기간 안이면 메인 팝업 + 이벤트 섹션 카드 동시 표시
- `link`가 `#`으로 시작하면 페이지 내 섹션 스크롤, 그 외 외부 URL
- `priority` 높은 것 하나만 팝업, `hideDays`: 닫은 뒤 N일 재표시 금지

## 유튜브 연동

- `youtube-config.json`: channelId(`UC...`), count
- 12시간마다 Actions가 채널 RSS(최신 15개)에서 count 개 가져와 `src/data/videos.json` 갱신 → 커밋 → 재배포
- 설명은 영상 description 자동 추출 (태그 제거, 90자)
- 채널 ID 찾기: 채널 페이지 HTML에서 `"externalId":"UC..."`

## 히어로

- `content.hero.video` 에 mp4 경로 넣으면 영상 모드 (자동재생·무음·루프)
- 빈 값이면 `hero.poster` 이미지 + Ken Burns 숨쉬기 애니메이션
- `content.hero.sets[]` 카피 세트 크로스페이드 (영상 시간 또는 8초 타이머)
- `prefers-reduced-motion`이면 애니메이션 비활성화

## 언어 추가/수정

`src/content/ko.json` 을 기준으로 zh/ja 같은 키 구조.
