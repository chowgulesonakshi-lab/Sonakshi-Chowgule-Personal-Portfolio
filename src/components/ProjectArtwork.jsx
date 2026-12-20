import React from 'react'

function ProjectArtwork({ project }) {
  if (project.kind === 'finance') {
    return (
      <div className="ink-plate plate-finance" aria-hidden="true">
        <svg viewBox="0 0 460 320" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="pfWash" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1b2030" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#0d0f17" stopOpacity="0.88" />
            </linearGradient>
          </defs>
          <rect width="460" height="320" fill="url(#pfWash)" />
          <circle cx="332" cy="112" r="78" fill="none" stroke="#d5d9e6" strokeWidth="0.8" strokeOpacity="0.22" />
          <circle cx="332" cy="112" r="52" fill="none" stroke="#c94c5b" strokeWidth="0.9" strokeOpacity="0.45" />
          <text
            x="332"
            y="148"
            textAnchor="middle"
            fontFamily="Cormorant Garamond, serif"
            fontSize="118"
            fill="#e8e5df"
            fillOpacity="0.16"
          >
            ₹
          </text>
          <path d="M0,262 L92,218 L184,242 L292,162 L390,192 L460,128" fill="none" stroke="#d5d9e6" strokeWidth="1.2" strokeOpacity="0.42" />
          <path d="M0,262 L92,218 L184,242 L292,162 L390,192 L460,128 L460,320 L0,320 Z" fill="#171b2a" fillOpacity="0.55" />
          <circle cx="292" cy="162" r="4" fill="#c94c5b" />
          <circle cx="390" cy="192" r="3" fill="#e8e5df" fillOpacity="0.7" />
        </svg>
        <div className="ink-plate-meta">
          <span>PLATE 01 · PERSONAL FINANCE</span>
          <small>KK—001</small>
        </div>
        <div className="ink-plate-title">
          Make money
          <br />
          <em>make sense.</em>
        </div>
      </div>
    )
  }

  if (project.kind === 'sentinel') {
    return (
      <div className="ink-plate plate-sentinel" aria-hidden="true">
        <svg viewBox="0 0 460 320" preserveAspectRatio="xMidYMid slice">
          <rect width="460" height="320" fill="#101420" fillOpacity="0.82" />
          {/* Subtle architectural radar rings */}
          <g transform="translate(310, 128)" fill="none">
            <circle r="112" stroke="#cfd6e6" strokeWidth="0.6" strokeOpacity="0.16" />
            <circle r="80" stroke="#cfd6e6" strokeWidth="0.7" strokeOpacity="0.22" />
            <circle r="48" stroke="#c94c5b" strokeWidth="0.8" strokeOpacity="0.42" />
            <line x1="-124" y1="0" x2="124" y2="0" stroke="#cfd6e6" strokeWidth="0.5" strokeOpacity="0.12" />
            <line x1="0" y1="-124" x2="0" y2="124" stroke="#cfd6e6" strokeWidth="0.5" strokeOpacity="0.12" />
            <circle cx="56" cy="-58" r="3.5" fill="#e8e5df" fillOpacity="0.85" />
            <circle cx="-42" cy="-24" r="4" fill="#c94c5b" />
            <circle cx="24" cy="42" r="3" fill="#e8e5df" fillOpacity="0.65" />
            <circle r="7" fill="#c94c5b" fillOpacity="0.9" />
            <circle r="16" stroke="#c94c5b" strokeWidth="0.8" strokeOpacity="0.45" />
          </g>
        </svg>
        <div className="ink-plate-meta">
          <span>PLATE 02 · OBSERVABILITY</span>
          <small>SN—002</small>
        </div>
        <div className="ink-plate-title">
          Know when
          <br />
          <em>systems drift.</em>
        </div>
      </div>
    )
  }

  return (
    <div className="ink-plate plate-cloud" aria-hidden="true">
      <svg viewBox="0 0 460 320" preserveAspectRatio="xMidYMid slice">
        <rect width="460" height="320" fill="#121420" fillOpacity="0.82" />
        {/* Layered parchment-stone architectural folios */}
        <g transform="translate(245, 58)">
          <rect x="0" y="34" width="126" height="92" transform="rotate(-12 63 80)" fill="#181d2c" stroke="#9aa6c7" strokeWidth="0.8" strokeOpacity="0.34" />
          <rect x="34" y="16" width="126" height="92" transform="rotate(-3 97 62)" fill="#1f2538" stroke="#cfd6e6" strokeWidth="0.8" strokeOpacity="0.36" />
          <rect x="64" y="0" width="126" height="92" transform="rotate(7 127 46)" fill="#252b40" stroke="#c94c5b" strokeWidth="0.9" strokeOpacity="0.52" />
          <line x1="88" y1="30" x2="156" y2="38" stroke="#e8e5df" strokeWidth="1" strokeOpacity="0.42" />
          <line x1="84" y1="48" x2="144" y2="56" stroke="#e8e5df" strokeWidth="1" strokeOpacity="0.28" />
        </g>
        <path d="M0,275 L110,218 L230,256 L360,196 L460,236 L460,320 L0,320 Z" fill="#0c0e15" fillOpacity="0.72" />
      </svg>
      <div className="ink-plate-meta">
        <span>PLATE 03 · CONTAINERS &amp; CI/CD</span>
        <small>CV—003</small>
      </div>
      <div className="ink-plate-title">
        Files, from
        <br />
        <em>API to cloud.</em>
      </div>
    </div>
  )
}

export default ProjectArtwork
