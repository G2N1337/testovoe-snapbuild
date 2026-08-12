import { asset } from '../../constants/assets'

export function Integrations() {
  return <section className="section shell new-section integrations">
    <div className="section-head"><h2>Встраивается в привычный процесс</h2><p>Снэпбилд забирает правила бренда из ваших источников и возвращает результат туда, где команда уже работает.</p></div>
    <img className="integrations-image" src={asset('integrations.png')} alt="От идеи, бренда и контента к готовым материалам через Снэпбилд" />
  </section>
}
