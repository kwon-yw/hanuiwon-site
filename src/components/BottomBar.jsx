/** 하단 고정 바: 전화 | 카톡상담 | 네이버예약 | YouTube (스켈레톤 4칸 구조) */
export default function BottomBar({ t }) {
  const parts = t.visit.phoneParts || []
  const tel = parts.length ? `tel:${parts.join('')}` : null
  return (
    <nav className="bottom-bar" aria-label="빠른 문의">
      {tel ? (
        <a className="bb-cell" href={tel} aria-label={t.bottom.call}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
          </svg>
        </a>
      ) : (
        <span className="bb-cell" />
      )}
      <a className="bb-cell bb-kakao" href={t.links.consult} target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M12 4C7 4 3 7.1 3 11c0 2.5 1.7 4.7 4.2 5.9l-.9 3.3c-.1.3.3.6.6.4l3.9-2.6c.4 0 .8.1 1.2.1 5 0 9-3.1 9-7S17 4 12 4z" fill="currentColor" />
        </svg>
        <span>{t.bottom.kakao}</span>
      </a>
      <a className="bb-cell bb-naver" href={t.links.reserve} target="_blank" rel="noopener">
        <span className="bb-n" aria-hidden="true">N</span>
        <span>{t.bottom.naver}</span>
      </a>
      <a className="bb-cell" href={t.links.youtube} target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15.2V8.8l5.2 3.2z" fill="currentColor" />
        </svg>
        <span>{t.bottom.youtube}</span>
      </a>
    </nav>
  )
}
