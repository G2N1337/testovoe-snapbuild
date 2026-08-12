import { useRef, type PointerEvent } from 'react'
import { roadmapItems } from '../../data/content'

export function Roadmap() {
  const scroller = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; left: number } | null>(null)
  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!scroller.current) return
    drag.current = { x: event.clientX, left: scroller.current.scrollLeft }
    scroller.current.classList.add('is-dragging')
    scroller.current.setPointerCapture(event.pointerId)
  }
  const dragTrack = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current && scroller.current) {
      scroller.current.scrollLeft = drag.current.left - (event.clientX - drag.current.x)
    }
  }
  const stopDrag = () => {
    drag.current = null
    scroller.current?.classList.remove('is-dragging')
  }

  return <section id="roadmap" className="section shell roadmap-timeline">
    <header className="timeline-header"><h2>Каждый день — новый релиз</h2><p>Приоритизируем бэклог для ваших целей</p></header>
    <div className="timeline-scroller" ref={scroller} onPointerDown={startDrag} onPointerMove={dragTrack} onPointerUp={stopDrag} onPointerCancel={stopDrag}><div className="timeline-track">{roadmapItems.map(([title, description, date, reached]) => <article className={`timeline-item${reached ? ' is-reached' : ''}`} key={title}><span className="timeline-dot" aria-hidden="true"><span className="timeline-dot-halo" /><span className="timeline-dot-core" /></span><div className="timeline-body"><h3>{title}</h3><p className="timeline-desc">{description}</p><p className="timeline-date">{date}</p></div></article>)}</div></div>
  </section>
}
