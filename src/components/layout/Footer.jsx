import { asset } from '../../constants/assets'

export function Footer() {
  return <footer className="footer shell">
    <div className="footer-brand"><img src={asset('logo.svg')} alt="Снэпбилд" /><p>Платформа, где все создается в рамках вашего бренда и дизайн-системы</p></div>
    <nav><b>Навигация</b><a href="#product">Продукт</a><a href="#possibilities">Возможности</a><a href="#compare">Преимущества</a><a href="#security">Безопасность</a><a href="#roadmap">Роадмап</a><a href="#faq">Частые вопросы</a></nav>
    <nav><b>Документация</b><a href="https://snapbuild.ru/privacy" target="_blank" rel="noreferrer">Политика конфиденциальности</a><a href="#faq">FAQ</a></nav>
    <nav><b>Контакты</b><a href="#contact">Запросить демо</a><a href="https://t.me/snapbuild" target="_blank" rel="noreferrer">Telegram</a></nav>
    <div className="footer-legal"><p className="copyright">© Сгенерировано в Снэпбилде. Все права защищены.</p><a href="mailto:hey@snapbuild.ru">hey@snapbuild.ru</a></div>
  </footer>
}
