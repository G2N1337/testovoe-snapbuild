import { useEffect, useState } from 'react'
import { asset } from '../../constants/assets'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-is-open', open)
    return () => document.documentElement.classList.remove('menu-is-open')
  }, [open])

  return <>
    <header className={`topbar${scrolled ? ' is-scrolled' : ''}${open ? ' menu-open' : ''}`}>
      <a href="#top" className="logo"><img src={asset('logo.svg')} alt="Снэпбилд" /></a>
      <nav className="nav"><a href="#product">Продукт</a><a href="#possibilities">Возможности</a><a href="#security">Безопасность</a><a href="#faq">FAQ</a></nav>
      <a className="btn btn-dark desktop-cta" href="#contact">Начать сейчас</a>
      <button className="menu" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Закрыть меню' : 'Открыть меню'}><span className="menu-icon" /></button>
    </header>
    {open && <nav className="mobile-menu" onClick={() => setOpen(false)}><a href="#possibilities">Возможности</a><a href="#product">Продукт</a><a href="#security">Безопасность</a><a href="#faq">FAQ</a><a className="mobile-menu-cta" href="#contact">Начать сейчас</a></nav>}
  </>
}
