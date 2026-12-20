import React from 'react'

const chapters = [
  { id: 'home', numeral: 'I', label: 'Valley' },
  { id: 'about', numeral: 'II', label: 'Bamboo' },
  { id: 'work', numeral: 'III', label: 'Fortress' },
  { id: 'toolkit', numeral: 'IV', label: 'Ridge' },
  { id: 'contact', numeral: 'V', label: 'Clearing' },
]

function JourneyRail({ activeSection }) {
  const current =
    activeSection === 'approach' ? 'work' : activeSection

  return (
    <aside className="journey-rail" aria-label="World journey navigation">
      <div className="journey-rail-line" aria-hidden="true" />
      {chapters.map((c) => {
        const isActive = current === c.id
        return (
          <a
            key={c.id}
            href={`#${c.id}`}
            className={`journey-stop ${isActive ? 'active' : ''}`}
            aria-current={isActive ? 'true' : undefined}
          >
            <span className="journey-tooltip">
              {c.numeral} · {c.label}
            </span>
            <i />
          </a>
        )
      })}
    </aside>
  )
}

export default JourneyRail
