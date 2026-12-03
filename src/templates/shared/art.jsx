/** Original line drawings used wherever a real photo has not been supplied yet. */
const SHAPES = {
  plate: (
    <>
      <circle cx="32" cy="32" r="22" />
      <circle cx="32" cy="32" r="13" />
      <path d="M26 33c2-6 10-8 13-2-3 6-10 7-13 2Z" />
    </>
  ),
  table: <path d="M10 28h44M16 28v22M48 28v22M24 28c0-6 4-9 8-9s8 3 8 9M32 19v-5" />,
  glass: <path d="M20 14h24l-4 38H24ZM22 28h20M36 14l5-8" />,
  pot: <path d="M14 28h36v14a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8ZM8 28h48M24 20c-3-4 3-6 0-10M40 20c-3-4 3-6 0-10" />,
  house: <path d="M10 30 32 12l22 18M16 26v26h32V26M27 52V38h10v14" />,
  box: <path d="M10 22 32 12l22 10v22L32 54 10 44ZM10 22l22 10 22-10M32 32v22" />,
  car: (
    <>
      <path d="M10 42V32l6-12h30l8 12v10ZM10 32h44" />
      <circle cx="20" cy="44" r="5" />
      <circle cx="44" cy="44" r="5" />
    </>
  ),
  pin: (
    <>
      <path d="M32 56s18-17 18-30a18 18 0 0 0-36 0c0 13 18 30 18 30Z" />
      <circle cx="32" cy="26" r="6" />
    </>
  ),
  ruler: <path d="M8 44 44 8l12 12-36 36ZM18 34l5 5M26 26l8 8M34 18l5 5" />,
  flower: (
    <>
      <circle cx="32" cy="24" r="5" />
      <path d="M32 19c-6-14 12-9 4 1 14-6 9 12-1 4 6 14-12 9-4-1-14 6-9-12 1-4M32 32v24M32 48c-8 0-12-5-12-10 8 0 12 5 12 10Z" />
    </>
  ),
}

export const Art = ({ name }) => (
  <svg
    className="t-art"
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {SHAPES[name] ?? SHAPES.box}
  </svg>
)
