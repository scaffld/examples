import { Plus } from 'lucide-react'
import { useState } from 'react'
import { siteConfig } from '../config/content.js'
import { cn } from '../lib/cn.js'
import { RevealWords } from './ui/RevealWords.jsx'

/** Resource list with expandable summaries (no dead links to articles that don't exist). */
export const Insights = () => {
  const { insightsIntro, insights } = siteConfig
  const [open, setOpen] = useState(0)

  return (
    <section id="resources" aria-labelledby="resources-title" className="bg-white py-24 sm:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow text-moss" data-reveal>
            {insightsIntro.label}
          </p>
          <RevealWords id="resources-title" text={insightsIntro.title} className="display-md mt-6 text-forest" />
          <p className="mt-6 text-stone" data-reveal>
            {insightsIntro.body}
          </p>
        </div>

        <ul className="border-t border-mist lg:col-span-8" data-reveal-stagger>
          {insights.map((insight, index) => {
            const isOpen = open === index
            const panelId = `insight-${index}`
            return (
              <li key={insight.title} className="border-b border-mist">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="group grid w-full grid-cols-[1fr_auto] items-center gap-6 py-7 text-left sm:grid-cols-[8rem_1fr_auto]"
                  >
                    <span className="col-span-2 text-xs font-semibold tracking-[0.16em] text-moss uppercase sm:col-span-1">
                      {insight.category}
                      <span className="mt-1 block font-normal tracking-normal text-stone normal-case">
                        {insight.date}
                      </span>
                    </span>
                    <span className="font-display text-xl font-semibold tracking-tight text-forest transition-colors group-hover:text-moss sm:text-2xl">
                      {insight.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'flex h-10 w-10 items-center justify-center border border-forest/20 text-forest transition-all duration-500',
                        isOpen && 'rotate-45 border-moss bg-moss text-white',
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  className={cn(
                    'grid transition-[grid-template-rows] duration-700 ease-out-expo',
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <p className="max-w-2xl pb-8 leading-relaxed text-stone sm:ml-[calc(8rem+1.5rem)]">
                      {insight.summary}
                    </p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
