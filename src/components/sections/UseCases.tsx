import { useEffect, useState } from 'react'
import { asset } from '../../constants/assets'
import { useCaseTabs } from '../../data/content'

const SLIDE_DURATION = 8000

export function UseCases() {
  const [tab, setTab] = useState(0)
  const [active, setActive] = useState(0)
  const [cycle, setCycle] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (active < useCaseTabs[tab].items.length - 1) setActive(active + 1)
      else {
        setActive(0)
        setTab((tab + 1) % useCaseTabs.length)
      }
      setCycle(value => value + 1)
    }, SLIDE_DURATION)
    return () => clearTimeout(timer)
  }, [tab, active, cycle])

  const selectTab = (index: number) => {
    setTab(index)
    setActive(0)
    setCycle(value => value + 1)
  }
  const selectItem = (index: number) => {
    setActive(index)
    setCycle(value => value + 1)
  }
  const current = useCaseTabs[tab].items[active]

  return <section id="possibilities" className="section shell usecases">
    <div className="use-head">
      <h2>Любой контент в фирменном стиле за считанные минуты</h2>
      <div className="pills" role="tablist">{useCaseTabs.map((item, index) => <button role="tab" aria-selected={tab === index} className={tab === index ? 'active' : ''} onClick={() => selectTab(index)} key={item.name}>{item.name}</button>)}</div>
    </div>
    <div className="use-grid">
      <div className="steps">{useCaseTabs[tab].items.map((item, index) => <button className={active === index ? 'active' : ''} onClick={() => selectItem(index)} key={item[0]}><div><h3>{item[0]}</h3><p><span>{item[1]}</span></p></div><i className="progress"><i key={`${tab}-${active}-${cycle}`} className={active === index ? 'fill' : ''} /></i></button>)}</div>
      <div className="use-preview"><img key={`${tab}-${active}`} src={asset(current[2])} alt="" /></div>
    </div>
  </section>
}
