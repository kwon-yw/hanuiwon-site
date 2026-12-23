import Reveal from '../components/Reveal.jsx'
import fees from '../data/fees.json'

/** 비급여 진료비 고시 페이지 — 시안 기준(안내 문구 + 4열 표). 항목·가격은 src/data/fees.json에서 수정 */
export default function FeesPage() {
  return (
    <main className="page">
      <section className="ps ps-fees">
        <div className="wrap-inner">
          <Reveal>
            <p className="ps-kicker">{fees.kicker}</p>
            <h1 className="ps-title fees-title">{fees.title}</h1>
            <p className="fees-intro">{fees.intro}</p>
          </Reveal>
          <Reveal className="fees-table-wrap" delay={140}>
            <table className="fees-table">
              <thead>
                <tr>
                  {fees.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fees.items.map((it, i) => (
                  <tr key={i}>
                    <td className="fees-name" data-label="항목">
                      {it.name}
                    </td>
                    <td data-label="단위">{it.unit}</td>
                    <td className="fees-price" data-label="금액">
                      {it.price}
                    </td>
                    <td className="fees-note" data-label="비고">
                      {it.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
