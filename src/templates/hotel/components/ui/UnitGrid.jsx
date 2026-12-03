import { useRef, useState } from 'react'
import UnitCard from './UnitCard'
import { useI18n } from '../../i18n'
import { gsap, Flip, useGSAP, SPRING, prefersReduced } from '../../motion.js'

const TYPES = ['all', 'pool', 'jacuzzi']

const Chip = ({ active, children, ...rest }) => (
  <button
    type="button"
    aria-pressed={active}
    className={`rounded-full px-4 py-2 text-[0.9375rem] transition-[background-color,color,transform] duration-300 active:scale-95 ${
      active ? 'bg-ink text-bg' : 'text-muted shadow-[inset_0_0_0_1px_var(--line)] hover:text-ink'
    }`}
    {...rest}
  >
    {children}
  </button>
)

/** Filterable unit grid. Filtering re-flows the cards with GSAP Flip so the change reads as one motion. */
const UnitGrid = ({ units, showCluster = true }) => {
  const root = useRef(null)
  const flipState = useRef(null)
  const [type, setType] = useState('all')
  const [beds, setBeds] = useState('any')
  const { t } = useI18n()

  const typeOptions = TYPES.filter((id) => id === 'all' || units.some((u) => u[id]))
  const bedOptions = [...new Set(units.map((u) => u.bedrooms))].sort((a, b) => a - b)
  const matches = (u) => (type === 'all' || u[type]) && (beds === 'any' || u.bedrooms === beds)
  const count = units.filter(matches).length

  const update = (fn) => {
    if (!prefersReduced()) flipState.current = Flip.getState(root.current.querySelectorAll('[data-card]'))
    fn()
  }
  const reset = () => update(() => { setType('all'); setBeds('any') })

  useGSAP(() => {
    const state = flipState.current
    if (!state) return
    flipState.current = null
    Flip.from(state, {
      duration: 0.75,
      ease: 'power3.inOut',
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: SPRING, stagger: 0.04 }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.96, duration: 0.3, ease: 'power2.in' }),
    })
  }, { scope: root, dependencies: [type, beds] })

  return (
    <div ref={root}>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {typeOptions.length > 2 && (
            <div role="group" aria-label={t('grid.typeGroup')} className="flex flex-wrap gap-2">
              {typeOptions.map((id) => (
                <Chip key={id} active={type === id} onClick={() => update(() => setType(id))}>{t(`grid.${id}`)}</Chip>
              ))}
            </div>
          )}
          {bedOptions.length > 1 && (
            <div role="group" aria-label={t('grid.bedsGroup')} className="flex flex-wrap gap-2">
              <Chip active={beds === 'any'} onClick={() => update(() => setBeds('any'))}>{t('grid.anySize')}</Chip>
              {bedOptions.map((b) => (
                <Chip key={b} active={beds === b} onClick={() => update(() => setBeds(b))}>{t('grid.beds', { b })}</Chip>
              ))}
            </div>
          )}
        </div>
        <p role="status" className="text-sm text-muted">{t('grid.showing', { n: count })}</p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {units.map((u) => (
          <UnitCard key={u.code} unit={u} showCluster={showCluster} data-card className={matches(u) ? '' : 'hidden'} />
        ))}
      </div>

      {count === 0 && (
        <div className="mt-4 rounded-3xl bg-surface px-6 py-14 text-center">
          <p className="text-lg">{t('grid.emptyTitle')}</p>
          <p className="mt-1 text-muted">{t('grid.emptyBody')}</p>
          <button type="button" onClick={reset} className="btn btn-ghost mt-6">{t('grid.clear')}</button>
        </div>
      )}
    </div>
  )
}

export default UnitGrid
