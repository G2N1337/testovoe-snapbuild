import { useState } from 'react'
import { faqs } from '../../data/content'

interface FAQItemProps {
  question: string
  answer: string
}

function FAQItem({ question, answer }: FAQItemProps) {
  const [open, setOpen] = useState(false)
  return <article className={`faq-item${open ? ' is-open' : ''}`}>
    <button className="faq-head" type="button" aria-expanded={open} onClick={() => setOpen(!open)}><span>{question}</span><i className="faq-icon" aria-hidden="true" /></button>
    <div className="faq-panel"><p>{answer}</p></div>
  </article>
}

export function FAQ() {
  return <section id="faq" className="section shell faq-section">
    <header className="faq-header"><h2>Часто задаваемые вопросы</h2><p>Ответы, которые помогут вам принять решение уверенно — без рисков для бренда и безопасности</p></header>
    <div className="faq-columns"><div className="faq-column">{faqs.slice(0, 4).map(([question, answer]) => <FAQItem question={question} answer={answer} key={question} />)}</div><div className="faq-column">{faqs.slice(4).map(([question, answer]) => <FAQItem question={question} answer={answer} key={question} />)}</div></div>
  </section>
}
