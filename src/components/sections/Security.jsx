import { asset } from '../../constants/assets'
import { securityCards } from '../../data/content'

export function Security() {
  return <section id="security" className="section shell process-section security-section">
    <div className="section-head"><h2>Безопасность без компромиссов</h2></div>
    <div className="process-grid">{securityCards.map(([image, title, text]) => <article className="media-card" key={title}><img src={asset(image)} alt="" /><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
  </section>
}
