import React, { useMemo } from 'react'

function SakuraPetals({ count = 18, variant = 'hero' }) {
  const petals = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const seed = (i * 37 + 13) % 100
      const seed2 = (i * 61 + 29) % 100
      const size = variant === 'hero' ? 7 + (seed % 11) : 6 + (seed % 7)
      return {
        id: i,
        left: `${(i * 100) / count + ((seed % 7) - 3)}%`,
        top: `${-8 - (seed2 % 22)}%`,
        size,
        duration: variant === 'hero' ? 11 + (seed % 12) : 16 + (seed % 14),
        delay: -((i * 1.9 + (seed % 5)) % 18),
        sway: 26 + (seed2 % 56),
        rotate: seed * 3.6,
        opacity: variant === 'hero' ? 0.45 + (seed % 40) / 100 : 0.16 + (seed % 20) / 100,
        blur: size > 14 ? '1px' : size < 9 ? '0.6px' : '0px',
      }
    })
  }, [count, variant])

  return (
    <div className={`sakura-layer sakura-${variant}`} aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="sakura-petal"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size * 0.62}px`,
            opacity: p.opacity,
            filter: `blur(${p.blur})`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--sway': `${p.sway}px`,
            '--rot': `${p.rotate}deg`,
          }}
        />
      ))}
    </div>
  )
}

export default SakuraPetals
