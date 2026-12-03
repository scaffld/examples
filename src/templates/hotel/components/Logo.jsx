import { useState } from 'react'
import { brand } from '../brand.js'

/** The client's logo from ?logo=, otherwise the business name set as a wordmark. */
const Logo = ({ className = 'h-9' }) => {
  const [failed, setFailed] = useState(false)
  if (brand.logo && !failed) {
    return <img src={brand.logo} alt={brand.name} onError={() => setFailed(true)} className={`${className} w-auto max-w-44 object-contain`} />
  }
  return (
    <span className="flex items-center gap-2.5 text-[1.05rem] font-semibold tracking-[-0.02em] text-ink">
      <span aria-hidden className="grid size-8 place-items-center rounded-full bg-accent text-sm text-accent-ink">
        {brand.name.trim().charAt(0).toUpperCase()}
      </span>
      <span className="hidden max-w-[22ch] truncate min-[400px]:block min-[400px]:max-w-[10ch] sm:max-w-[22ch]">{brand.name}</span>
    </span>
  )
}

export default Logo
