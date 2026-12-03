/**
 * Inline outline icons (24px grid, drawn to match the original heroicons look)
 * so the template needs no icon package.
 */
const icon = (d) => {
  const Icon = ({ className = '', strokeWidth = 1.5, ...rest }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={rest['aria-label'] ? undefined : true}
      className={className}
      {...rest}
    >
      {[].concat(d).map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  )
  return Icon
}

export const ArrowRightIcon = icon('M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3')
export const ArrowUpRightIcon = icon('m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25')
export const ArrowsPointingOutIcon = icon(
  'M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15',
)
export const Bars2Icon = icon('M3.75 9h16.5m-16.5 6.75h16.5')
export const CheckIcon = icon('m4.5 12.75 6 6 9-13.5')
export const ChevronLeftIcon = icon('M15.75 19.5 8.25 12l7.5-7.5')
export const ChevronRightIcon = icon('m8.25 4.5 7.5 7.5-7.5 7.5')
export const MapPinIcon = icon([
  'M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  'M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z',
])
export const MoonIcon = icon(
  'M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z',
)
export const SunIcon = icon(
  'M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z',
)
export const Square2StackIcon = icon(
  'M16.5 8.25V6a2.25 2.25 0 0 0-2.25-2.25H6A2.25 2.25 0 0 0 3.75 6v8.25A2.25 2.25 0 0 0 6 16.5h2.25m8.25-8.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-7.5A2.25 2.25 0 0 1 8.25 18v-1.5m8.25-8.25h-6a2.25 2.25 0 0 0-2.25 2.25v6',
)
export const XMarkIcon = icon('M6 18 18 6M6 6l12 12')
