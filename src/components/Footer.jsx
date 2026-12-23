import { Link } from 'react-router-dom'

/** 푸터 — 법적 고시 링크(개인정보처리방침·비급여) + 사업자 정보. 문의 전화는 visit.phoneParts(단일 출처) */
export default function Footer({ t }) {
  const tel = (t.visit.phoneParts || []).join('-')
  return (
    <footer className="site-footer">
      <div className="wrap">
        <nav className="footer-links" aria-label="법적 고시">
          <Link to="/privacy">{t.footer.privacy}</Link>
          <span aria-hidden="true">·</span>
          <Link to="/fees">{t.footer.fees}</Link>
        </nav>
        <p className="footer-business">
          {t.footer.business} · TEL {tel}
        </p>
        <p className="disclaimer">{t.footer.disclaimer}</p>
        <p className="copyright">{t.footer.copyright}</p>
      </div>
    </footer>
  )
}
