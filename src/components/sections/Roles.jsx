import { useState } from 'react'
import { roles } from '../../data/content'

export function Roles() {
  const [active, setActive] = useState(0)
  return <section className="section shell new-section roles"><div className="roles-layout">
    <div><h2>Один бренд.<br />Любая команда.</h2><div className="role-list">{roles.map((role, index) => <button className={index === active ? 'active' : ''} onClick={() => setActive(index)} key={role[0]}><span>0{index + 1}</span>{role[0]}</button>)}</div></div>
    <article className="role-stage"><span>{roles[active][0]}</span><h3>{roles[active][1]}</h3><div className="mock-stack"><div /><div /><div /></div><p>−67% времени от идеи до первого материала</p></article>
  </div></section>
}
