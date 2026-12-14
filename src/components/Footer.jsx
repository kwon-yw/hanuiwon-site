export default function Footer({ t }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="disclaimer">{t.footer.disclaimer}</p>
        <p className="copyright">{t.footer.copyright}</p>
      </div>
    </footer>
  )
}
