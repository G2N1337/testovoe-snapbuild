import { asset } from '../../constants/assets'
import { companyLogos } from '../../data/content'

export function CompanyLogos() {
  return <section id="logos" className="logo-strip">
    <p>С платформой работают команды, для которых бренд — закон</p>
    <div className="logo-track">{[false, true].map(copy => <div className="logo-group" aria-hidden={copy || undefined} key={String(copy)}>{companyLogos.map(([src, alt], index) => <span className={`company-logo company-logo-${index + 1}`} key={src}><img src={asset(src)} alt={copy ? '' : alt} /></span>)}</div>)}</div>
  </section>
}
