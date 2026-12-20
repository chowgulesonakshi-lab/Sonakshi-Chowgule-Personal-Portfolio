import React, { useMemo } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

const stars = [
  { x: 9, y: 12, r: 1.2 }, { x: 16, y: 24, r: 0.9 }, { x: 24, y: 8, r: 1.4 },
  { x: 31, y: 19, r: 0.8 }, { x: 38, y: 11, r: 1.1 }, { x: 44, y: 27, r: 0.9 },
  { x: 52, y: 9, r: 1.5 }, { x: 59, y: 18, r: 1.0 }, { x: 66, y: 7, r: 1.2 },
  { x: 73, y: 21, r: 0.8 }, { x: 81, y: 13, r: 1.3 }, { x: 88, y: 26, r: 1.0 },
  { x: 93, y: 10, r: 1.1 }, { x: 12, y: 36, r: 0.9 }, { x: 27, y: 33, r: 1.1 },
  { x: 49, y: 31, r: 0.8 }, { x: 68, y: 34, r: 1.0 }, { x: 84, y: 38, r: 0.8 },
  { x: 21, y: 15, r: 1.0 }, { x: 41, y: 6, r: 1.3 }, { x: 62, y: 14, r: 0.9 },
  { x: 77, y: 5, r: 1.1 }, { x: 5, y: 28, r: 1.0 }, { x: 95, y: 32, r: 0.9 },
]

function BambooStalks({ side = 'left' }) {
  const stalks =
    side === 'left'
      ? [
          { x: 24, w: 18, lean: 4, nodes: 6 },
          { x: 78, w: 12, lean: -2.5, nodes: 7 },
          { x: 128, w: 22, lean: 2.2, nodes: 5 },
          { x: 186, w: 10, lean: -1.8, nodes: 8 },
          { x: 232, w: 14, lean: 3.1, nodes: 6 },
        ]
      : [
          { x: 46, w: 12, lean: -3.2, nodes: 7 },
          { x: 104, w: 20, lean: -1.5, nodes: 5 },
          { x: 162, w: 14, lean: 2.4, nodes: 6 },
          { x: 216, w: 22, lean: -2.8, nodes: 5 },
          { x: 266, w: 11, lean: 1.6, nodes: 8 },
        ]

  return (
    <svg viewBox="0 0 300 900" preserveAspectRatio="xMidYMid slice" className="world-bamboo-svg">
      <defs>
        <linearGradient id={`bamboo-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#080b10" />
          <stop offset="68%" stopColor="#141a26" />
          <stop offset="100%" stopColor={side === 'left' ? '#2c354b' : '#182030'} />
        </linearGradient>
      </defs>
      {stalks.map((s, i) => (
        <g key={i} transform={`rotate(${s.lean} ${s.x} 900)`}>
          <rect x={s.x - s.w / 2} y="-40" width={s.w} height="980" fill={`url(#bamboo-${side})`} />
          {Array.from({ length: s.nodes }).map((_, n) => {
            const ny = 90 + n * (800 / s.nodes)
            const leafDir = (n + i) % 2 === 0 ? 1 : -1
            return (
              <g key={n}>
                <rect
                  x={s.x - s.w / 2 - 2.5}
                  y={ny}
                  width={s.w + 5}
                  height="4.5"
                  rx="2"
                  fill="#0b0f17"
                  stroke="#364259"
                  strokeWidth="0.6"
                  strokeOpacity="0.55"
                />
                {(n === 1 || n === 2 || n === 4) && (
                  <g transform={`translate(${s.x}, ${ny})`} opacity="0.88">
                    <path
                      d={`M0,0 Q${leafDir * 44},-22 ${leafDir * 82},-4 Q${leafDir * 42},10 0,0 Z`}
                      fill="#121722"
                    />
                    <path
                      d={`M0,2 Q${leafDir * 36},18 ${leafDir * 68},32 Q${leafDir * 32},26 0,2 Z`}
                      fill="#182030"
                    />
                    <path
                      d={`M0,-2 Q${leafDir * 24},-36 ${leafDir * 52},-42 Q${leafDir * 28},-18 0,-2 Z`}
                      fill="#0e121b"
                    />
                  </g>
                )}
              </g>
            )
          })}
        </g>
      ))}
    </svg>
  )
}

function ContinuousWorld({ sectionRefs = {} }) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const p = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 26,
    restDelta: 0.0008,
  })

  // Continuous Atmospheric Color Evolution (never abrupt swaps)
  const violetWash = useTransform(p, [0, 0.25, 0.52, 0.78, 1], [0.06, 0.1, 0.2, 0.16, 0.08])
  const emberHorizon = useTransform(p, [0, 0.32, 0.52, 0.68, 0.9, 1], [0, 0, 0.12, 0.04, 0.1, 0.12])

  // Stars & Constellations — crispest on the Elevated Mountain Ridge
  const starsOpacity = useTransform(p, [0, 0.18, 0.36, 0.55, 0.74, 0.88, 1], [0.28, 0.12, 0.2, 0.55, 0.95, 0.68, 0.52])
  const constellationOpacity = useTransform(p, [0.58, 0.74, 0.86, 1], [0, 0.58, 0.22, 0.12])

  // Persistent Atmospheric Moon — returns in Clearing for full-circle closure
  const moonOpacity = useTransform(p, [0, 0.18, 0.34, 0.52, 0.74, 0.92, 1], [0.96, 0.34, 0.46, 0.66, 0.92, 0.98, 1])
  const moonX = useTransform(p, [0, 0.25, 0.55, 0.78, 1], ['0vw', '-4vw', '-10vw', '-18vw', '-4vw'])
  const moonY = useTransform(p, [0, 0.25, 0.55, 0.78, 1], ['0vh', '-4vh', '-2vh', '-8vh', '3vh'])
  const moonScale = useTransform(p, [0, 0.28, 0.55, 0.76, 1], [1, 0.86, 0.94, 0.8, 1.1])

  // Geographically Continuous Mountain Range
  const farMtnY = useTransform(p, [0, 0.3, 0.6, 0.8, 1], ['0vh', '4vh', '2vh', '9vh', '1vh'])
  const farMtnOpacity = useTransform(p, [0, 0.25, 0.4, 0.65, 0.82, 1], [0.95, 0.38, 0.62, 0.85, 0.82, 0.95])
  const midMtnY = useTransform(p, [0, 0.3, 0.6, 0.8, 1], ['0vh', '12vh', '10vh', '20vh', '4vh'])
  const midMtnOpacity = useTransform(p, [0, 0.24, 0.45, 0.75, 0.9, 1], [0.95, 0.3, 0.55, 0.38, 0.75, 0.9])

  // Each environment is anchored to its real section, not a guessed page percentage.
  // This keeps transitions aligned when copy, projects or viewport height changes.
  const { scrollYProgress: aboutProgress } = useScroll({
    target: sectionRefs.about,
    offset: ['start end', 'end start'],
  })
  const { scrollYProgress: projectsProgress } = useScroll({
    target: sectionRefs.projects,
    offset: ['start end', 'end start'],
  })
  const { scrollYProgress: skillsProgress } = useScroll({
    target: sectionRefs.skills,
    offset: ['start end', 'end start'],
  })
  const { scrollYProgress: contactProgress } = useScroll({
    target: sectionRefs.contact,
    offset: ['start end', 'end start'],
  })

  // Bamboo enters with the About chapter, then parts as the visitor leaves it.
  const bambooOpacity = useTransform(aboutProgress, [0, 0.14, 0.82, 1], [0, 0.96, 0.96, 0])
  const bambooLeftX = useTransform(aboutProgress, [0, 0.2, 0.78, 1], ['-36%', '0%', '-4%', '-44%'])
  const bambooRightX = useTransform(aboutProgress, [0, 0.2, 0.78, 1], ['36%', '0%', '4%', '44%'])
  const bambooY = useTransform(aboutProgress, [0, 1], ['4vh', '-8vh'])
  const shaftsOpacity = useTransform(aboutProgress, [0, 0.2, 0.78, 1], [0, 0.55, 0.42, 0])

  // The fortress grows into view with the actual Projects section.
  const fortressOpacity = useTransform(projectsProgress, [0, 0.14, 0.84, 1], [0, 0.96, 0.94, 0])
  const fortressY = useTransform(projectsProgress, [0, 0.5, 1], ['14vh', '0vh', '-12vh'])
  const fortressScale = useTransform(projectsProgress, [0, 0.5, 1], [0.96, 1.02, 1.08])

  // The ridge and cloud sea follow the Skills section's actual viewport progress.
  const ridgeOpacity = useTransform(skillsProgress, [0, 0.14, 0.84, 1], [0, 0.94, 0.92, 0])
  const ridgeY = useTransform(skillsProgress, [0, 0.5, 1], ['16vh', '2vh', '-8vh'])
  const cloudSeaOpacity = useTransform(skillsProgress, [0, 0.18, 0.82, 1], [0, 0.86, 0.7, 0.22])

  // The final clearing returns as the Contact section enters the viewport.
  const clearingOpacity = useTransform(contactProgress, [0, 0.18, 1], [0, 0.96, 1])
  const clearingY = useTransform(contactProgress, [0, 1], ['12vh', '0vh'])

  // Valley Foreground Framing (Hero)
  const valleyFgOpacity = useTransform(p, [0, 0.16, 0.28], [1, 0.6, 0])
  const valleyFgY = useTransform(p, [0, 0.28], ['0vh', '-10vh'])

  // Drifting Fog and persistent cloud ribbons create depth between the locations.
  const fogShiftA = useTransform(p, [0, 1], ['-6%', '10%'])
  const fogShiftB = useTransform(p, [0, 1], ['8%', '-12%'])
  const cloudDriftA = useTransform(p, [0, 0.5, 1], ['-5vw', '3vw', '-4vw'])
  const cloudDriftB = useTransform(p, [0, 0.5, 1], ['5vw', '-4vw', '6vw'])
  const cloudLift = useTransform(p, [0, 0.5, 1], ['2vh', '-3vh', '1vh'])
  const cloudOpacity = useTransform(p, [0, 0.18, 0.42, 0.7, 1], [0.28, 0.48, 0.3, 0.5, 0.34])

  const motes = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => {
      const seed = (i * 47 + 19) % 100
      return {
        id: i,
        left: `${(i * 100) / 18 + ((seed % 5) - 2)}%`,
        top: `${-10 - (seed % 25)}%`,
        size: 5 + (seed % 7),
        dur: 14 + (seed % 14),
        delay: -((i * 2.1) % 18),
        sway: 24 + (seed % 42),
        crimson: i % 5 === 0,
      }
    })
  }, [])

  return (
    <div className="continuous-world" aria-hidden="true">
      {/* 01. Persistent Base Night Sky */}
      <div className="world-sky-base" />
      <motion.div className="world-sky-violet" style={{ opacity: violetWash }} />
      <motion.div className="world-horizon-ember" style={{ opacity: emberHorizon }} />

      {/* 02. Celestial Stars & Ridge Constellations */}
      <motion.div className="world-stars" style={{ opacity: starsOpacity }}>
        <svg viewBox="0 0 100 50" preserveAspectRatio="xMidYMin slice">
          {stars.map((s, idx) => (
            <circle
              key={idx}
              cx={s.x}
              cy={s.y}
              r={s.r * 0.18}
              fill={idx % 6 === 0 ? '#f3dbe0' : '#dce2f0'}
              className={reduce ? '' : 'star-twinkle'}
              style={{ animationDelay: `${(idx * 0.37) % 4}s` }}
            />
          ))}
          <motion.g
            style={{ opacity: constellationOpacity }}
            stroke="#c7cfe3"
            strokeWidth="0.09"
            fill="none"
          >
            <polyline points="24,8 31,19 38,11 44,27" />
            <polyline points="52,9 59,18 66,7 73,21 81,13" />
            <line x1="59" y1="18" x2="62" y2="14" />
          </motion.g>
        </svg>
      </motion.div>

      {/* 03. Persistent Atmospheric Moon */}
      <motion.div
        className="world-moon-anchor"
        style={
          reduce
            ? { opacity: 0.9 }
            : { opacity: moonOpacity, x: moonX, y: moonY, scale: moonScale }
        }
      >
        <div className="world-moon-corona" />
        <div className="world-moon-disc">
          <div className="world-moon-texture" />
        </div>
      </motion.div>

      {/* 04. Persistent Far Mountain Silhouettes (Geographic Continuity) */}
      <motion.div
        className="world-layer world-far-mountains"
        style={reduce ? undefined : { y: farMtnY, opacity: farMtnOpacity }}
      >
        <svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="farPeakGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#262b40" />
              <stop offset="48%" stopColor="#171b2a" />
              <stop offset="100%" stopColor="#0d1018" />
            </linearGradient>
            <linearGradient id="moonRim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7c87a8" stopOpacity="0.1" />
              <stop offset="55%" stopColor="#c5cde0" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#e2e6f0" stopOpacity="0.52" />
            </linearGradient>
          </defs>
          {/* Soft atmospheric cloud ribbons behind peaks */}
          <path
            d="M-60,295 Q180,255 390,285 Q620,248 870,278 Q1120,242 1500,292 L1500,360 L-60,360 Z"
            fill="#24293d"
            opacity="0.34"
          />
          {/* Continuous valley mountain range */}
          <path
            d="M-40,560 L110,415 L220,455 L345,332 L475,442 L610,368 L745,445 L915,288 L1065,365 L1200,262 L1340,382 L1490,340 L1490,820 L-40,820 Z"
            fill="url(#farPeakGrad)"
          />
          <path
            d="M345,332 L475,442 L610,368 L745,445 L915,288 L1065,365 L1200,262 L1340,382"
            fill="none"
            stroke="url(#moonRim)"
            strokeWidth="1.5"
          />
        </svg>
      </motion.div>

      {/* 05. Persistent Midground Valley Ridge */}
      <motion.div
        className="world-layer world-mid-mountains"
        style={reduce ? undefined : { y: midMtnY, opacity: midMtnOpacity }}
      >
        <svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="midRidgeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1b1f30" />
              <stop offset="60%" stopColor="#10131d" />
              <stop offset="100%" stopColor="#090b10" />
            </linearGradient>
          </defs>
          <path
            d="M-50,610 Q140,495 310,545 Q520,450 725,575 Q955,470 1190,520 Q1350,468 1490,530 L1490,820 L-50,820 Z"
            fill="url(#midRidgeGrad)"
          />
        </svg>
      </motion.div>

      {/* 06. Drifting Valley Fog Layers */}
      <motion.div className="world-fog fog-a" style={reduce ? undefined : { x: fogShiftA }} />
      <motion.div className="world-fog fog-b" style={reduce ? undefined : { x: fogShiftB }} />

      {/* Persistent cloud bands bridge each location instead of resetting the backdrop. */}
      <motion.div
        className="world-cloud-ribbon cloud-ribbon-high"
        style={reduce ? { opacity: 0.2 } : { x: cloudDriftA, y: cloudLift, opacity: cloudOpacity }}
      />
      <motion.div
        className="world-cloud-ribbon cloud-ribbon-mid"
        style={reduce ? { opacity: 0.16 } : { x: cloudDriftB, y: cloudLift, opacity: cloudOpacity }}
      />
      <motion.div
        className="world-cloud-ribbon cloud-ribbon-low"
        style={reduce ? { opacity: 0.12 } : { x: cloudDriftA, y: cloudLift, opacity: cloudOpacity }}
      />

      {/* 07. HERO Foreground Framing: Distant Torii & Pine Silhouette */}
      <motion.div
        className="world-layer world-valley-fg"
        style={reduce ? { opacity: 0 } : { opacity: valleyFgOpacity, y: valleyFgY }}
      >
        <svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMax slice">
          {/* Dark foreground valley crag framing bottom edge */}
          <path
            d="M-20,820 L-20,665 Q120,615 260,670 Q420,735 610,745 Q840,758 1060,695 Q1255,638 1460,690 L1460,820 Z"
            fill="#0a0c11"
          />
          {/* Subtle distant valley torii gate silhouette on right knoll */}
          <g transform="translate(1070, 622)" opacity="0.92">
            <rect x="14" y="18" width="6" height="58" fill="#181219" />
            <rect x="54" y="18" width="6" height="58" fill="#181219" />
            <path d="M-2,14 Q37,6 76,14 L73,21 Q37,15 1,21 Z" fill="#1f141c" />
            <rect x="6" y="29" width="62" height="5" fill="#181219" />
            <path d="M-2,14 Q37,6 76,14" fill="none" stroke="#b23a48" strokeWidth="1.2" strokeOpacity="0.62" />
          </g>
          {/* Quiet gnarled pine branch silhouette left */}
          <g fill="#080a0f">
            <path d="M88,690 Q98,630 132,600 Q118,640 120,692 Z" />
            <path d="M128,608 Q166,592 204,606 Q168,614 132,620 Z" />
            <path d="M116,625 Q76,612 40,628 Q78,635 114,638 Z" />
            <path d="M138,592 Q156,576 184,584 Q158,594 136,598 Z" />
          </g>
        </svg>
      </motion.div>

      {/* 08. ABOUT: Dense Bamboo Forest + Moonlight Shafts */}
      <motion.div
        className="world-bamboo-shafts"
        style={reduce ? { opacity: 0 } : { opacity: shaftsOpacity }}
      />
      <motion.div
        className="world-bamboo-side bamboo-left"
        style={reduce ? { opacity: 0 } : { opacity: bambooOpacity, x: bambooLeftX, y: bambooY }}
      >
        <BambooStalks side="left" />
      </motion.div>
      <motion.div
        className="world-bamboo-side bamboo-right"
        style={reduce ? { opacity: 0 } : { opacity: bambooOpacity, x: bambooRightX, y: bambooY }}
      >
        <BambooStalks side="right" />
      </motion.div>

      {/* 09. PROJECTS: Ancient Japanese Fortress / Temple on Weathered Cliffs */}
      <motion.div
        className="world-layer world-fortress"
        style={
          reduce
            ? { opacity: 0 }
            : { opacity: fortressOpacity, y: fortressY, scale: fortressScale }
        }
      >
        <svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="cliffStone" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1c2030" />
              <stop offset="55%" stopColor="#11141e" />
              <stop offset="100%" stopColor="#090b10" />
            </linearGradient>
            <radialGradient id="fortressGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#d96b62" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#b23a48" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#b23a48" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Atmospheric Fog Ring behind cliff */}
          <ellipse cx="1050" cy="590" rx="520" ry="110" fill="#2c2944" opacity="0.28" />

          {/* Weathered Mountain Cliffs & Slanted Ishigaki Fortress Wall */}
          <path
            d="M680,820 L740,625 L825,525 L915,495 L1280,495 L1390,565 L1470,640 L1470,820 Z"
            fill="url(#cliffStone)"
          />
          {/* Subtle stone masonry lines */}
          <g stroke="#343b52" strokeWidth="1" strokeOpacity="0.38">
            <line x1="875" y1="530" x2="1240" y2="530" />
            <line x1="845" y1="566" x2="1285" y2="566" />
            <line x1="812" y1="604" x2="1320" y2="604" />
            <line x1="785" y1="646" x2="1355" y2="646" />
          </g>

          {/* Multi-Tiered Ancient Japanese Keep / Temple Silhouette (Right-Midground) */}
          <g transform="translate(888, 178)">
            {/* Subtle distant crimson window glow */}
            <circle cx="195" cy="245" r="78" fill="url(#fortressGlow)" opacity="0.45" />

            {/* Base Keep */}
            <rect x="82" y="242" width="226" height="82" fill="#121622" />
            <rect x="116" y="266" width="16" height="18" fill="#c94c5b" opacity="0.65" />
            <rect x="186" y="264" width="20" height="22" fill="#df7a67" opacity="0.72" />
            <rect x="256" y="266" width="16" height="18" fill="#c94c5b" opacity="0.65" />

            {/* Lower Curved Eave */}
            <path d="M12,248 Q105,240 132,202 L258,202 Q285,240 378,248 Q290,256 195,252 Q100,256 12,248 Z" fill="#0d1018" />
            <path d="M14,247 Q105,239 132,202 L258,202 Q285,239 376,247" fill="none" stroke="#647091" strokeWidth="1.4" strokeOpacity="0.52" />

            {/* Middle Tier */}
            <rect x="118" y="142" width="154" height="62" fill="#141826" />
            <rect x="160" y="160" width="12" height="15" fill="#d96b62" opacity="0.55" />
            <rect x="218" y="160" width="12" height="15" fill="#d96b62" opacity="0.55" />

            {/* Middle Curved Eave */}
            <path d="M58,148 Q132,140 156,108 L234,108 Q258,140 332,148 Q256,155 195,152 Q134,155 58,148 Z" fill="#0d1018" />
            <path d="M60,147 Q132,139 156,108 L234,108 Q258,139 330,147" fill="none" stroke="#7884a6" strokeWidth="1.3" strokeOpacity="0.52" />

            {/* Upper Keep Tier */}
            <rect x="148" y="66" width="94" height="44" fill="#151a2a" />
            <rect x="188" y="79" width="14" height="16" fill="#e08972" opacity="0.72" />

            {/* Crown Curved Roof & Spire */}
            <path d="M102,70 Q152,64 176,36 L214,36 Q238,64 288,70 Q235,76 195,74 Q155,76 102,70 Z" fill="#0c0f17" />
            <path d="M105,69 Q152,63 176,36 L214,36 Q238,63 285,69" fill="none" stroke="#9aa6c7" strokeWidth="1.2" strokeOpacity="0.55" />
            <path d="M192,36 L195,-8 L198,36 Z" fill="#10141f" />
            <circle cx="195" cy="-8" r="2.8" fill="#c94c5b" opacity="0.8" />
          </g>

          {/* Left Weathered Stone Cliff & Distant Lower Torii */}
          <path d="M-30,820 L-30,635 Q95,605 220,660 Q320,705 435,780 L435,820 Z" fill="#0c0f17" />
          <g transform="translate(110, 560)" opacity="0.7">
            <rect x="12" y="16" width="5" height="62" fill="#16111a" />
            <rect x="46" y="16" width="5" height="62" fill="#16111a" />
            <path d="M-4,12 Q31,4 66,12 L64,19 Q31,13 -2,19 Z" fill="#1d121c" />
            <rect x="4" y="27" width="55" height="4" fill="#16111a" />
            <path d="M-4,12 Q31,4 66,12" fill="none" stroke="#b23a48" strokeWidth="1.1" strokeOpacity="0.5" />
          </g>
        </svg>
      </motion.div>

      {/* 10. SKILLS: Elevated High-Altitude Ridge & Cloud Sea */}
      <motion.div
        className="world-cloud-sea"
        style={reduce ? { opacity: 0 } : { opacity: cloudSeaOpacity }}
      />
      <motion.div
        className="world-layer world-ridge"
        style={reduce ? { opacity: 0 } : { opacity: ridgeOpacity, y: ridgeY }}
      >
        <svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="ridgeTopGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1b2033" />
              <stop offset="60%" stopColor="#0e111b" />
              <stop offset="100%" stopColor="#090b10" />
            </linearGradient>
          </defs>
          <path
            d="M-30,820 L-30,590 Q120,545 275,585 Q460,635 675,668 Q940,705 1190,625 Q1340,580 1470,615 L1470,820 Z"
            fill="url(#ridgeTopGrad)"
          />
          <path
            d="M-30,590 Q120,545 275,585 Q460,635 675,668 Q940,705 1190,625 Q1340,580 1470,615"
            fill="none"
            stroke="#c6cee3"
            strokeWidth="1.3"
            strokeOpacity="0.34"
          />
          {/* Lone windswept ridge pine silhouette */}
          <g transform="translate(118, 466)" fill="#0c0f17">
            <path d="M22,102 Q26,64 16,32 Q24,34 32,68 L30,102 Z" />
            <path d="M18,38 Q-10,24 -32,36 Q-4,44 22,48 Z" />
            <path d="M20,44 Q52,32 82,42 Q50,52 20,54 Z" />
            <path d="M14,22 Q38,10 62,18 Q36,26 16,28 Z" />
          </g>
        </svg>
      </motion.div>

      {/* 11. CONTACT: Peaceful Open Mountain Clearing & Quiet Stone Lantern */}
      <motion.div
        className="world-layer world-clearing"
        style={reduce ? { opacity: 0 } : { opacity: clearingOpacity, y: clearingY }}
      >
        <svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMax slice">
          <defs>
            <radialGradient id="lanternEmber" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffe1c4" stopOpacity="0.95" />
              <stop offset="32%" stopColor="#c95b54" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#b23a48" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path
            d="M-30,820 L-30,700 Q220,668 510,705 Q840,748 1120,670 Q1310,618 1470,660 L1470,820 Z"
            fill="#090b10"
          />
          <path
            d="M1120,670 Q1310,618 1470,660"
            fill="none"
            stroke="#c6cee3"
            strokeWidth="1.2"
            strokeOpacity="0.3"
          />
          {/* Quiet Stone Lantern (tōrō) overlooking the valley */}
          <g transform="translate(1158, 558)">
            <circle cx="42" cy="58" r="56" fill="url(#lanternEmber)" opacity="0.65" />
            <polygon points="18,128 66,128 58,114 26,114" fill="#151926" />
            <rect x="33" y="74" width="18" height="42" fill="#121520" />
            <polygon points="16,76 68,76 62,68 22,68" fill="#1c2130" />
            <rect x="26" y="45" width="32" height="24" fill="#121520" />
            <rect x="32" y="50" width="20" height="14" rx="1.5" fill="#d97264" opacity="0.9" />
            <rect x="36" y="53" width="12" height="8" fill="#ffe9d0" />
            <path d="M8,47 Q25,38 42,24 Q59,38 76,47 Z" fill="#191e2c" />
            <path d="M8,47 Q42,54 76,47" fill="none" stroke="#4c5773" strokeWidth="1.2" strokeOpacity="0.55" />
            <circle cx="42" cy="21" r="4" fill="#1c2130" />
          </g>
        </svg>
      </motion.div>

      {/* 12. Subtle Falling Leaves & Atmospheric Motes */}
      {!reduce && (
        <div className="world-motes">
          {motes.map((m) => (
            <span
              key={m.id}
              className={`world-mote ${m.crimson ? 'mote-crimson' : ''}`}
              style={{
                left: m.left,
                top: m.top,
                width: `${m.size}px`,
                height: `${m.size * 0.48}px`,
                animationDuration: `${m.dur}s`,
                animationDelay: `${m.delay}s`,
                '--sway': `${m.sway}px`,
              }}
            />
          ))}
        </div>
      )}

      {/* 13. Subtle Painterly Ink-Grain Texture */}
      <svg className="world-grain" width="100%" height="100%">
        <filter id="inkGrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#inkGrain)" />
      </svg>
    </div>
  )
}

export default ContinuousWorld
