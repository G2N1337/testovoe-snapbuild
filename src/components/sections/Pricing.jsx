import { useState } from 'react'
import { plans } from '../../data/content'
import { getPlanPeriod, getPlanPrice } from '../../utils/pricing'
import { CheckIcon } from '../ui/Icons'

export function Pricing() {
  const [annual, setAnnual] = useState(true)
  return <section className="section shell new-section pricing">
    <div className="section-head"><h2>Масштабируется вместе с командой</h2><div className="switch"><button className={!annual ? 'active' : ''} onClick={() => setAnnual(false)}>Ежемесячно</button><button className={annual ? 'active' : ''} onClick={() => setAnnual(true)}>За год <small>−20%</small></button></div></div>
    <div className="price-grid">{plans.map((plan, index) => <article className={index === 1 ? 'featured' : ''} key={plan[0]}>{index === 1 && <span className="popular">Популярный</span>}<h3>{plan[0]}</h3><p>{plan[1]}</p><strong>{getPlanPrice(plan[2], annual)}</strong><small>{getPlanPeriod(plan[2])}</small><a href="#contact" className={index === 1 ? 'btn btn-light' : 'btn btn-dark'}>Выбрать тариф</a><ul>{plan[3].map(item => <li key={item}><CheckIcon />{item}</li>)}</ul></article>)}</div>
  </section>
}
