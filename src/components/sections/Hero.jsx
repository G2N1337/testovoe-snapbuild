import { asset } from '../../constants/assets'

export function Hero() {
  return <section id="top" className="hero shell">
    <div className="hero-glow" />
    <div className="hero-copy">
      <h1>Платформа, где все создается в рамках вашего бренда и дизайн-системы</h1>
      <p>Подключите дизайн-систему к Снэпбилду, чтобы каждый участник команды мог создавать профессиональные материалы в фирменном стиле за минуты, а не дни.</p>
      <a className="btn btn-light hero-cta shine-cta" href="#contact"><span data-text="Начать сейчас">Начать сейчас</span></a>
    </div>
    <div className="hero-window"><img src={asset('hero.webp')} alt="Интерфейс платформы Снэпбилд" /></div>
  </section>
}
