import { useState, type FormEvent } from 'react'
import { isLeadFormValid } from '../../utils/validation'
import { ArrowIcon } from '../ui/Icons'

export function Contact() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isLeadFormValid(new FormData(event.currentTarget))) {
      setError('Заполните имя и укажите корректный рабочий email')
      return
    }
    setError('')
    setSent(true)
  }

  return <section id="contact" className="section shell new-section contact"><div className="contact-card">
    <div><h2>{sent ? 'Заявка принята' : 'Покажем Снэпбилд на вашем бренде'}</h2><p>{sent ? 'Спасибо! Мы свяжемся с вами и подготовим демонстрацию.' : 'Оставьте контакты — подготовим персональное демо и оценим внедрение за 30 минут.'}</p></div>
    {sent ? <div className="success"><span>✓</span>До встречи на демо</div> : <form onSubmit={submit} noValidate><label>Как вас зовут<input name="name" placeholder="Имя и фамилия" /></label><label>Рабочий email<input name="email" type="email" placeholder="name@company.ru" /></label><label>Компания<input name="company" placeholder="Название компании" /></label>{error && <p className="form-error">{error}</p>}<button className="btn btn-light">Запросить демо <ArrowIcon /></button><small>Нажимая кнопку, вы соглашаетесь с обработкой персональных данных.</small></form>}
  </div></section>
}
