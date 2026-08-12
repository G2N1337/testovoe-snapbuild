import { asset } from '../../constants/assets'
import { processCards } from '../../data/content'

export function Process() {
  return <section id="product" className="section shell process-section">
    <div className="section-head"><h2>Одна платформа — весь маркетинг</h2><p>Сайты, изображения, видео, баннеры и презентации — из одной идеи, в вашем стиле</p></div>
    <div className="process-grid">{processCards.map(([image, title, text]) => <article className="media-card" key={title}><img src={asset(image)} alt="" /><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
  </section>
}
