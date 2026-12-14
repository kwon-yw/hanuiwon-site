/** 우측하단 플로팅: 카카오톡 상담 + 네이버 예약 (항상 표시) */
export default function QuickFloat({ t }) {
  return (
    <nav className="quick-float" aria-label="빠른 문의">
      <a className="qf qf-kakao" href={t.links.consult} target="_blank" rel="noopener" title="카카오톡 상담" aria-label="카카오톡 상담">
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
          <path
            d="M12 4C7 4 3 7.1 3 11c0 2.5 1.7 4.7 4.2 5.9l-.9 3.3c-.1.3.3.6.6.4l3.9-2.6c.4 0 .8.1 1.2.1 5 0 9-3.1 9-7S17 4 12 4z"
            fill="#191919"
          />
        </svg>
      </a>
      <a className="qf qf-naver" href={t.links.reserve} target="_blank" rel="noopener" title="네이버 예약" aria-label="네이버 예약">
        <span className="qf-n" aria-hidden="true">N</span>
      </a>
    </nav>
  )
}
