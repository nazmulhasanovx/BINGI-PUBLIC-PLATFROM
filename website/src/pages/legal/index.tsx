import { NavLink, useParams } from 'react-router-dom'
import { useLang } from '../../i18n/lang'
import { site } from '@/data/site'
import { legalPages, legalPending } from '@/data/legal'
import { fmtDate } from '../blog'

// Text comes from the admin (Legal pages); until something is published there, from data/legal.ts.
export default function Legal() {
  const { doc = 'privacy' } = useParams()
  const { t, lang } = useLang()
  const d = legalPages.find((p) => p.slug === doc) ?? legalPages[0]
  return (
    <div className="container-x pt-8 md:pt-14 grid gap-8 md:grid-cols-[220px_1fr]">
      <nav aria-label="Legal" className="flex flex-wrap md:flex-col gap-2">
        {legalPages.map((p) => (
          <NavLink key={p.slug} to={`/legal/${p.slug}`} className={({ isActive }) => `h-11 shrink-0 inline-flex items-center rounded-full px-4 text-[15px] transition-colors duration-200 ${isActive ? 'bg-ink text-white font-medium' : 'text-muted-foreground hover:text-ink'}`}>{t(p.title)}</NavLink>
        ))}
      </nav>
      <article className="card p-6 md:p-10">
        <h1 className="display text-[36px] md:text-[48px]">{t(d.title)}</h1>
        {d.updated && d.body.length > 0 && <p className="mt-2 text-[14px] text-soft">{t({ bn: 'সর্বশেষ আপডেট', en: 'Last updated' })}: {fmtDate(d.updated, lang)}</p>}
        <div className="mt-5 space-y-3 text-[16px] leading-relaxed">
          {d.body.length === 0 && <p className="text-muted-foreground">{t(legalPending)}</p>}
          {d.body.map((b, i) =>
            'h' in b ? <h2 key={i} className="pt-4 text-[19px] font-semibold tracking-tight">{t(b.h)}</h2>
            : 'p' in b ? <p key={i} className={i === 0 ? '' : 'text-muted-foreground'}>{t(b.p)}</p>
            : <ul key={i} className="list-disc space-y-2 pl-5 text-muted-foreground">{b.list.map((x, j) => <li key={j}>{t(x)}</li>)}</ul>
          )}
          <section>
            <h2 className="pt-4 text-[19px] font-semibold tracking-tight">{t({ bn: 'যোগাযোগ', en: 'Contact' })}</h2>
            <p className="mt-3 text-muted-foreground">NEONECY · {t(site.address)} · <a className="text-link" href={`tel:${site.phoneIntl}`}>{site.phone}</a> · <a className="text-link" href={site.whatsapp}>WhatsApp</a></p>
          </section>
        </div>
      </article>
    </div>
  )
}
