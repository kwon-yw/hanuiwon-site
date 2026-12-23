# 로담한의원 홍대신촌점 소개 페이지 (React SPA · 4개 언어)

Vite + React + react-router(HashRouter). GitHub Pages 배포, 유튜브 자동 동기화,
이벤트 캐러셀 팝업. 백엔드 없음.

## 언어 · 라우팅

- 언어 4종: ko · en · zh · ja — **쿠키(`lang`)가 소유**, 경로는 아니다
- 과거 언어 경로(`/en`·`/zh`·`/ja`) 접근 시 쿠키 승격 후 홈으로 조용히 교체
- 헤더 브랜드명은 모든 언어 공통 영문 **"THE Rodam Hongdae"**
- 라우트(해시 기반 SPA):
  - `/#/` 홈 · `/#/lifting` LIFTING · `/#/wart` 편평사마귀 · `/#/recovery` 재생
  - `/#/clinic` CLINIC · `/#/privacy` 개인정보처리방침 · `/#/fees` 비급여 고시

## 구조

```
index.html                 Vite 진입점 (title·meta)
public/images/             hero · doctor1/2 · treatments · event · logo.svg 등
src/
  main.jsx                 React 마운트 + HashRouter
  App.jsx                  언어 상태 + 라우트 + 이벤트 필터(기간) 단일 계산
  i18n.js                  content JSON 로드 + 언어 초기화
  utils.js                 팝업/이벤트 상태, 언어별 값(pickLang), 스크롤
  styles.css               유동 반응형 스타일 + Spacing 토큰(--sp-* · --cta-gap)
  content/{ko,en,zh,ja}.json   언어별 문구(단일 출처) — 고치면 그 언어 전 사이트 반영
  data/
    events.json            이벤트 단일 출처(SSoT) — 문구·가격·사진·기간,
                           메인 섹션 + 캐러셀 팝업이 같은 목록을 공유
    EVENTS.md              ★ 이벤트 수정 가이드 (가격·사진·기간·절차)
    fees.json              비급여 고시 표 (가격은 여기만 수정)
    popups.json            스케줄 팝업 (기간·priority 기반, 비활성 시 빈 배열)
    videos.json            유튜브 동기화 산출물 (자동 생성 — 손으로 고치지 말 것)
    shian.json             (미사용)
  components/
    Header.jsx             sticky 헤더 + 언어 드롭다운
    SectionBlock.jsx       홈 섹션 렌더러 (statement/split/cards5/event/...)
    EventPopup.jsx         이벤트 3단계 캐러셀 팝업 (도트·페이지정보·스와이프)
    PromoSection.jsx       홈 프로모션 + CTA
    YouTube.jsx            유튜브 영상 카드 (videos.json)
    Visit.jsx              오시는 길 + 지도 + 상담 CTA
    Footer.jsx             법적 링크(privacy·fees) + 사업자 라인(대표 2인)
    BottomBar.jsx          하단 고정 바 (전화·카톡·네이버예약·YouTube)
    Popup.jsx              스케줄 팝업 (popups.json)
    Reveal.jsx             스크롤 리빌 래퍼
  pages/
    LiftingPage.jsx WartPage.jsx RecoveryPage.jsx ClinicPage.jsx
    PrivacyPage.jsx (한국어 전용) FeesPage.jsx
scripts/
  validate-events.mjs      빌드 전 events.json 검증 (필드·날짜·이미지 실존)
  youtube_sync.py          유튜브 RSS → videos.json 동기화
  shots.mjs 등             (개발용 스크린샷 도구)
.github/workflows/
  deploy.yml               main 푸시 → 빌드(검증 포함) → GitHub Pages
  youtube-sync.yml         12시간마다 영상 동기화 + 커밋
```

## 이벤트 (가격·문구·사진·기간)

**`src/data/events.json` 한 파일이 유일한 출처** — 메인 하단 이벤트 섹션과
캐러셀 팝업이 같은 데이터를 읽어 항상 동기화된다. 상세 절차는
[`src/data/EVENTS.md`](src/data/EVENTS.md) 를 보라. 요약:

- 가격 = 카드 1곳 수정 (문자열이면 4개 언어 공통, 객체면 언어별)
- 사진 = `public/images/event/eventN.jpg` 같은 이름 덮어쓰기 (JSON 수정 불필요)
- 기간 = 카드 `start`/`end`(YYYY-MM-DD) → 만료 시 팝업·섹션 자동 숨김
- 빌드 시 `scripts/validate-events.mjs` 가 필드·날짜·이미지 존재 검증 —
  위반 시 **배포 중단**

## 기타 단일 출처

- **문의 전화**: `content.*.visit.phoneParts` (배열) — 하단바·푸터가 join해서 사용
- **비급여 가격**: `src/data/fees.json` (FeesPage가 렌더링)
- **사업자 정보**: `content.*.footer.business` (대표 정상우 · 강창훈)
- **네이버 예약 URL**: `content.*.links.reserve`

## 로컬 실행

```bash
cd hanuiwon-site
npm install       # 최초 1회
npm run dev       # http://localhost:5173
npm run build     # 이벤트 검증 + dist/ 산출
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

- `src/content/ko.json` 을 기준으로 en/zh/ja 같은 키 구조
- `i18n.js` 의 CONTENT·`App.jsx` 의 경로 승격 규칙에 새 코드 추가
- 이벤트 문구는 `events.json` 의 `{ko,en,zh,ja}` 맵에 해당 언어 값만 추가
  (누락 시 ko 로 폴백 — 빌드 검증기가 4개 언어 완결성을 체크)
