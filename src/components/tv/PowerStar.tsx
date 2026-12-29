import type { Power } from '../../hooks/useTvState'

/** White four-pointed star flash shown while the CRT turns on or off. */
export function PowerStar({ power }: { power: Power }) {
  if (power !== 'turningOn' && power !== 'turningOff') return null
  const mode = power === 'turningOn' ? 'on' : 'off'

  return (
    <div className="power-star" data-mode={mode} aria-hidden="true">
      <span className="power-star__line" />
      <svg className="power-star__shape" viewBox="-50 -50 100 100">
        <path d="M0,-50 C3,-10 10,-3 50,0 C10,3 3,10 0,50 C-3,10 -10,3 -50,0 C-10,-3 -3,-10 0,-50 Z" fill="#fff" />
      </svg>
    </div>
  )
}
