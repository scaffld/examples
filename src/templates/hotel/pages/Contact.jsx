import { useRef } from 'react'
import { ArrowUpRightIcon } from '../icons.jsx'
import CopyButton from '../components/ui/CopyButton'
import MapEmbed from '../components/ui/MapEmbed'
import Destinations from '../components/ui/Destinations'
import { contact, waLink } from '../brand.js'
import { useReveal } from '../motion.js'
import { useI18n } from '../i18n'

const Contact = () => {
  const root = useRef(null)
  const { t } = useI18n()
  useReveal(root)

  const methods = [
    { key: 'whatsapp', label: t('contact.whatsapp'), value: contact.phone, href: contact.whatsapp, copy: t('contact.copyPhone') },
    { key: 'email', label: t('contact.email'), value: contact.email, href: `mailto:${contact.email}`, copy: t('contact.copyEmail') },
    { key: 'address', label: t('contact.address'), value: contact.address, href: contact.maps, copy: t('contact.copyAddress') },
  ]

  return (
    <main ref={root} className="mx-auto max-w-7xl px-5 pt-32 pb-28 md:px-8 md:pt-40 md:pb-40">
      <title>{t('meta.contact')}</title>

      <header className="max-w-3xl">
        <h1 data-reveal className="text-[clamp(2.6rem,6vw,5rem)] font-medium leading-[1.04] tracking-[-0.04em]">{t('contact.title')}</h1>
        <p data-reveal className="mt-6 max-w-[46ch] text-lg leading-relaxed text-muted">
          {t('contact.sub')}
        </p>
      </header>

      <div className="mt-14 grid grid-cols-1 gap-14 md:mt-20 lg:grid-cols-12 lg:gap-16">
        <section id="book" data-reveal aria-label={t('contact.formAria')} className="scroll-mt-28 rounded-3xl bg-surface p-7 md:p-10 lg:col-span-7">
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.03em]">{t('nav.book')}</h2>
          <p className="mt-4 max-w-[46ch] leading-relaxed text-muted">{t('unit.stayBody')}</p>
          <a href={waLink(t('form.msg.hello'))} target={contact.isSample ? undefined : '_blank'} rel="noreferrer" className="btn btn-primary mt-8">
            {t('contact.whatsapp')}
            <ArrowUpRightIcon className="btn-icon size-4" strokeWidth={2} />
          </a>
          <p className="mt-6 text-sm text-muted">{t('form.disclaimer')}</p>
        </section>

        <aside className="lg:col-span-5">
          <ul className="flex flex-col gap-2">
            {methods.map((m) => (
              <li key={m.key} data-reveal className="flex items-start gap-3 rounded-2xl px-4 py-4 transition-colors hover:bg-surface">
                <a href={m.href} target={m.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="group min-w-0 flex-1">
                  <span className="block text-sm text-muted">{m.label}</span>
                  <span className="mt-1 flex items-start gap-2 text-ink">
                    <span className="min-w-0 break-words">{m.value}</span>
                    <ArrowUpRightIcon className="mt-1 size-3.5 shrink-0 text-muted transition-[transform,color] duration-500 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" strokeWidth={2} />
                  </span>
                </a>
                <CopyButton value={m.value} label={m.copy} />
              </li>
            ))}
          </ul>

        </aside>
      </div>

      <section id="nearby" className="mt-28 scroll-mt-24 md:mt-40">
        <h2 data-reveal className="max-w-2xl text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.03em]">
          {t('contact.nearbyTitle')}
        </h2>
        <p data-reveal className="mt-4 max-w-[52ch] text-lg leading-relaxed text-muted">
          {t('contact.nearbyBody')}
        </p>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div data-reveal className="lg:col-span-7">
            <div className="lg:sticky lg:top-28">
              <MapEmbed className="aspect-[4/3] lg:aspect-[5/4]" />
              <a
                href={contact.maps}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-[0.9375rem] text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-current"
              >
                {t('contact.openMaps')}
                <ArrowUpRightIcon className="size-3.5" strokeWidth={2} />
              </a>
            </div>
          </div>
          <div data-reveal className="lg:col-span-5">
            <Destinations />
          </div>
        </div>
      </section>
    </main>
  )
}

export default Contact
