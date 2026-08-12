import { asset } from '../../constants/assets'
import { comparisonHead, comparisonRows } from '../../data/content'

interface ComparisonValueProps {
  value: string
}

function ComparisonValue({ value }: ComparisonValueProps) {
  if (value === 'ai-editor') return <><img src={asset('check.svg')} alt="" />+ ИИ</>
  if (value === 'check') return <img src={asset('check.svg')} alt="Есть" />
  if (value === '100% точность') return <>100%<br />точность</>
  return value
}

export function Compare() {
  return <section id="compare" className="section shell compare">
    <div className="section-head"><h2>Почему команды выбирают Снэпбилд</h2><p>Вы получаете не редактор, а результат: готовые маркетинговые материалы без проблем с настройками</p></div>
    <div className="table-wrap"><div className="compare-grid" role="table">
      <div className="brand-border" aria-hidden="true" />
      <div className="compare-row compare-head" role="row">{comparisonHead.map((item, index) => <div className={index === 0 ? 'cell label' : 'cell'} role="columnheader" key={item}><span className={index === 1 ? 'brand-name' : ''}>{item}</span></div>)}</div>
      {comparisonRows.map((row, rowIndex) => <div className="compare-row" role="row" key={rowIndex}>{row.map((value, index) => <div className={index === 0 ? 'cell label' : 'cell'} role="cell" key={index}><ComparisonValue value={value} /></div>)}</div>)}
    </div></div>
  </section>
}
