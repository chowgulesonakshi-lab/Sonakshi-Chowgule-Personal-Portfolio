import React, { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react'
import SakuraPetals from './SakuraPetals'

const sparkles = [
  { x: 486, y: 408, r: 2.2, d: 0 },
  { x: 512, y: 392, r: 1.6, d: 0.4 },
  { x: 540, y: 374, r: 2.6, d: 0.8 },
  { x: 572, y: 364, r: 1.8, d: 0.2 },
  { x: 602, y: 355, r: 2.1, d: 1.1 },
  { x: 462, y: 432, r: 1.5, d: 0.6 },
  { x: 640, y: 342, r: 1.7, d: 0.9 },
  { x: 380, y: 295, r: 1.4, d: 1.3 },
  { x: 710, y: 245, r: 1.5, d: 0.5 },
  { x: 890, y: 175, r: 1.8, d: 0.7 },
  { x: 1120, y: 148, r: 1.5, d: 1.5 },
  { x: 1280, y: 215, r: 2, d: 0.3 },
  { x: 1020, y: 230, r: 1.3, d: 1.2 },
  { x: 240, y: 210, r: 1.7, d: 0.4 },
]

function KamuiHero() {
  const heroRef = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const moonY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const farMtnY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])
  const midMtnY = useTransform(scrollYProgress, [0, 1], ['0%', '6%'])
  const ninjaX = useTransform(scrollYProgress, [0, .16, .34, .52, .72, 1], ['0px', '44px', '118px', '176px', '242px', '286px'])
  const ninjaY = useTransform(scrollYProgress, [0, .12, .25, .39, .54, .7, .86, 1], ['0px', '-42px', '-8px', '-86px', '-22px', '-68px', '-10px', '-36px'])
  const ninjaRotation = useTransform(scrollYProgress, [0, .18, .34, .52, .72, .88, 1], [-8, -4, -150, -360, -372, -386, -390])
  const ninjaScale = useTransform(scrollYProgress, [0, .12, .22, .38, .5, .66, .8, 1], [.78, .72, .82, .68, .8, .7, .8, .72])
  const poseLeap = useTransform(scrollYProgress, [0, .12, .2, .28, .38, .46], [1, 1, .55, 0, 0, 0])
  const poseTuck = useTransform(scrollYProgress, [.16, .26, .38, .48, .58], [0, 1, 1, .25, 0])
  const poseKick = useTransform(scrollYProgress, [.42, .54, .68, .82, .92], [0, 1, 1, .65, 0])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0px', '42px'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0])

  return (
    <section className="hero" id="home" ref={heroRef}>
      {/* Layered Sky & Atmospheric Lighting */}
      <div className="hero-sky" aria-hidden="true" />
      <div className="hero-sunrays" aria-hidden="true" />

      {/* Oversized Glowing Moon */}
      <motion.div
        className="hero-moon-wrap"
        style={reduce ? undefined : { y: moonY }}
        aria-hidden="true"
      >
        <div className="hero-moon-halo" />
        <div className="hero-moon" />
      </motion.div>

      {/* Far Mountains & Clouds SVG */}
      <motion.div
        className="hero-layer hero-layer-far"
        style={reduce ? undefined : { y: farMtnY }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 1440 810" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffe5d6" stopOpacity="0.82" />
              <stop offset="50%" stopColor="#ffc5d0" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#e5b8dc" stopOpacity="0.28" />
            </linearGradient>
            <linearGradient id="leftMtnLit" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffeadb" />
              <stop offset="45%" stopColor="#f6b3c6" />
              <stop offset="100%" stopColor="#9c7bb5" />
            </linearGradient>
            <linearGradient id="leftMtnShade" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a980be" />
              <stop offset="100%" stopColor="#4f3d7a" />
            </linearGradient>
            <linearGradient id="rightMtnLit" x1="15%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#fff0df" />
              <stop offset="32%" stopColor="#f8bfd0" />
              <stop offset="72%" stopColor="#b98ac6" />
              <stop offset="100%" stopColor="#654d92" />
            </linearGradient>
            <linearGradient id="rightMtnShade" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c494ca" />
              <stop offset="55%" stopColor="#775aa0" />
              <stop offset="100%" stopColor="#3c2f67" />
            </linearGradient>
          </defs>

          {/* Soft Sunset Clouds */}
          <path
            d="M0,145 Q130,118 220,136 Q295,105 390,126 Q470,114 545,148 L0,175 Z"
            fill="url(#cloudGrad)"
            opacity="0.7"
          />
          <path
            d="M490,135 Q560,112 630,128 Q695,95 790,118 Q845,108 900,136 Q780,148 490,135 Z"
            fill="url(#cloudGrad)"
            opacity="0.62"
          />
          <path
            d="M990,190 Q1090,162 1190,180 Q1285,142 1380,166 Q1420,158 1440,170 L1440,210 L990,210 Z"
            fill="url(#cloudGrad)"
            opacity="0.45"
          />

          {/* Left Sunlit Mountain Peak */}
          <path
            d="M-40,560 L118,350 L256,204 L365,260 L495,365 L590,520 L-40,620 Z"
            fill="url(#leftMtnLit)"
          />
          <path
            d="M256,204 L310,278 L278,340 L376,390 L495,365 L590,520 L210,560 Z"
            fill="url(#leftMtnShade)"
            opacity="0.68"
          />

          {/* Towering Right-Centre Mountain Peak */}
          <path
            d="M660,575 L825,280 L945,126 L1045,98 L1132,160 L1275,315 L1460,445 L1460,640 L660,640 Z"
            fill="url(#rightMtnLit)"
          />
          <path
            d="M1045,98 L1095,180 L1030,248 L1120,318 L1275,315 L1460,445 L1460,640 L945,640 Z"
            fill="url(#rightMtnShade)"
            opacity="0.58"
          />
          {/* Soft snow ridges */}
          <path
            d="M945,126 L1045,98 L1095,180 L1022,195 L980,152 Z"
            fill="#fff4ea"
            opacity="0.62"
          />
          <path
            d="M256,204 L315,248 L266,274 L214,252 Z"
            fill="#fff4ea"
            opacity="0.5"
          />
        </svg>
      </motion.div>

      {/* Midground Misty Valleys & Pine Silhouettes */}
      <motion.div
        className="hero-layer hero-layer-mid"
        style={reduce ? undefined : { y: midMtnY }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 1440 810" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="valleyFar" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8569aa" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#3f316b" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="valleyNear" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#584385" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#261c47" />
            </linearGradient>
            <linearGradient id="mistBand" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f8cbe0" stopOpacity="0" />
              <stop offset="30%" stopColor="#ffd8e4" stopOpacity="0.32" />
              <stop offset="70%" stopColor="#e2baf0" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#f8cbe0" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Far Pine Valley Ridge */}
          <path
            d="M0,565 L28,530 L42,555 L64,512 L80,548 L108,506 L124,544 L152,522 L176,552 L212,505 L234,542 L268,496 L288,532 L322,488 L345,526 L380,478 L404,518 L434,468 L460,515 L498,480 L520,520 L558,470 L585,512 L620,455 L648,498 L684,462 L712,502 L746,458 L774,504 L810,468 L836,510 L876,472 L904,514 L942,480 L970,522 L1012,486 L1042,524 L1080,476 L1108,518 L1150,486 L1178,526 L1218,495 L1250,535 L1290,492 L1324,536 L1365,500 L1400,538 L1440,510 L1440,810 L0,810 Z"
            fill="url(#valleyFar)"
          />

          {/* Soft Valley Mist */}
          <ellipse cx="700" cy="540" rx="680" ry="70" fill="url(#mistBand)" className="hero-mist-drift" />

          {/* Closer Pine Silhouette Ridge */}
          <path
            d="M0,625 L48,582 L68,610 L110,564 L132,602 L182,556 L205,595 L260,548 L290,590 L345,560 L372,598 L430,552 L456,594 L518,566 L544,606 L608,554 L635,600 L692,562 L724,606 L782,560 L815,608 L878,566 L910,606 L970,554 L1000,598 L1068,548 L1100,592 L1164,540 L1196,586 L1264,538 L1298,580 L1360,542 L1392,580 L1440,556 L1440,810 L0,810 Z"
            fill="url(#valleyNear)"
          />
        </svg>
      </motion.div>

      {/* Main Scenic Midground: Pagoda, Stairs, Bridge, Water Mist, Jumping Ninja */}
      <div className="hero-layer hero-layer-scene" aria-hidden="true">
        <svg viewBox="0 0 1440 810" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="roofGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e4459" />
              <stop offset="55%" stopColor="#132c3d" />
              <stop offset="100%" stopColor="#0f1b2e" />
            </linearGradient>
            <linearGradient id="roofHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5c9ab0" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#f3a9c6" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#4f839d" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="pagodaWood" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4a2e43" />
              <stop offset="100%" stopColor="#26192e" />
            </linearGradient>
            <radialGradient id="hearthGlow" cx="50%" cy="60%" r="55%">
              <stop offset="0%" stopColor="#fff3b5" />
              <stop offset="35%" stopColor="#ffb657" />
              <stop offset="72%" stopColor="#e86f4c" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#4e2340" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff4be" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#ffbc62" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#ff9b54" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bridgeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#7a4c56" />
              <stop offset="100%" stopColor="#352038" />
            </linearGradient>
            <linearGradient id="hillGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2e3f5b" />
              <stop offset="45%" stopColor="#1e2442" />
              <stop offset="100%" stopColor="#130f26" />
            </linearGradient>
            <linearGradient id="stairsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d9b4be" />
              <stop offset="100%" stopColor="#7b5c82" />
            </linearGradient>
            <linearGradient id="ninjaTrail" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59ab9" stopOpacity="0" />
              <stop offset="45%" stopColor="#ffc3d6" stopOpacity="0.55" />
              <stop offset="80%" stopColor="#ffd8a6" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="fgRockGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#22173d" />
              <stop offset="55%" stopColor="#140e29" />
              <stop offset="100%" stopColor="#0e0a1f" />
            </linearGradient>
            <linearGradient id="waterGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#281d4a" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#654e94" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#1a1235" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Misty Water Reflection Strip under Bridge */}
          <ellipse cx="755" cy="672" rx="340" ry="38" fill="url(#waterGlow)" />

          {/* Left Rocky Mountain Hill supporting the Pagoda */}
          <path
            d="M-30,720 Q45,565 185,535 Q315,505 430,552 Q525,595 620,680 L620,810 L-30,810 Z"
            fill="url(#hillGrad)"
          />
          {/* Dark-blue foliage bushes on hill */}
          <path
            d="M25,580 Q75,510 140,542 Q178,495 235,530 Q268,512 296,545 L296,575 L25,595 Z"
            fill="#16293d"
            opacity="0.92"
          />
          <path
            d="M365,548 Q408,498 465,528 Q505,515 538,560 L538,590 L365,580 Z"
            fill="#1c2747"
            opacity="0.9"
          />

          {/* Descending Stone/Wooden Stairs toward the Bridge */}
          <g opacity="0.9">
            <polygon points="338,498 422,498 632,638 525,652" fill="#3a2845" />
            {Array.from({ length: 13 }).map((_, idx) => {
              const t = idx / 12
              const x1 = 342 + t * 184
              const x2 = 420 + t * 204
              const y = 502 + t * 134
              return (
                <polygon
                  key={idx}
                  points={`${x1},${y} ${x2},${y} ${x2 + 6},${y + 6} ${x1 + 6},${y + 6}`}
                  fill="url(#stairsGrad)"
                  opacity={0.78 - t * 0.25}
                />
              )
            })}
          </g>

          {/* Traditional Japanese Pagoda / Shrine (Left Side) */}
          <g className="hero-pagoda" transform="translate(88, 178)">
            {/* Base deck & railings */}
            <rect x="78" y="294" width="232" height="14" rx="2" fill="#2d1d34" />
            <rect x="86" y="308" width="12" height="38" fill="#1d1326" />
            <rect x="284" y="308" width="12" height="38" fill="#1d1326" />
            <rect x="135" y="308" width="10" height="34" fill="#1d1326" />
            <rect x="235" y="308" width="10" height="34" fill="#1d1326" />
            {/* Balcony railing */}
            <line x1="78" y1="262" x2="310" y2="262" stroke="#4a2e46" strokeWidth="4" />
            <line x1="78" y1="278" x2="310" y2="278" stroke="#3b243b" strokeWidth="2.5" />
            {Array.from({ length: 15 }).map((_, i) => (
              <line key={i} x1={86 + i * 15.5} y1="262" x2={86 + i * 15.5} y2="294" stroke="#3e2640" strokeWidth="2.5" />
            ))}

            {/* Main Shrine Walls & Pillars */}
            <rect x="116" y="196" width="156" height="98" fill="url(#pagodaWood)" />
            <rect x="150" y="210" width="88" height="84" fill="url(#hearthGlow)" className="hero-hearth-flicker" />
            {/* Sacred interior flame */}
            <path
              d="M194,230 C203,245 207,258 202,268 C199,274 189,274 186,268 C181,258 185,245 194,230 Z"
              fill="#fff3b8"
              className="hero-flame"
            />
            <path
              d="M194,242 C199,252 201,260 198,266 C196,269 192,269 190,266 C187,260 189,252 194,242 Z"
              fill="#ffd166"
            />
            {/* Pillars */}
            <rect x="118" y="196" width="11" height="98" fill="#2a1a30" />
            <rect x="150" y="196" width="9" height="98" fill="#321f38" />
            <rect x="229" y="196" width="9" height="98" fill="#321f38" />
            <rect x="259" y="196" width="11" height="98" fill="#2a1a30" />
            {/* Warm rim inside doorway */}
            <rect x="159" y="210" width="70" height="4" fill="#ffc470" opacity="0.55" />

            {/* Lower Curved Swept Roof */}
            <path
              d="M10,206 Q92,202 152,158 L236,158 Q296,202 378,206 Q315,216 250,208 L138,208 Q73,216 10,206 Z"
              fill="url(#roofGrad)"
            />
            <path
              d="M14,205 Q92,199 152,158 L236,158 Q296,199 374,205"
              fill="none"
              stroke="url(#roofHighlight)"
              strokeWidth="3"
            />

            {/* Upper Tier */}
            <rect x="148" y="114" width="92" height="44" fill="#241c35" />
            <rect x="176" y="122" width="36" height="28" fill="#ffbe68" opacity="0.45" />
            <path
              d="M90,118 Q138,112 178,76 L210,76 Q250,112 298,118 Q250,126 194,122 Q138,126 90,118 Z"
              fill="url(#roofGrad)"
            />
            <path
              d="M93,117 Q138,110 178,76 L210,76 Q250,110 295,117"
              fill="none"
              stroke="url(#roofHighlight)"
              strokeWidth="2.5"
            />

            {/* Slender Spire */}
            <path d="M188,76 L194,0 L200,76 Z" fill="#17344a" />
            <ellipse cx="194" cy="40" rx="7" ry="2.5" fill="#29526c" />
            <ellipse cx="194" cy="54" rx="9" ry="2.8" fill="#29526c" />
            <ellipse cx="194" cy="25" rx="5" ry="2" fill="#29526c" />
            <circle cx="194" cy="0" r="4" fill="#ffd9a0" />

            {/* Hanging Lanterns under eaves */}
            {[
              { cx: 22, cy: 230 },
              { cx: 102, cy: 204 },
              { cx: 286, cy: 204 },
              { cx: 366, cy: 230 },
            ].map((l, idx) => (
              <g key={idx} className="hero-lantern-glow">
                <line x1={l.cx} y1={l.cy - 24} x2={l.cx} y2={l.cy - 8} stroke="#1a1226" strokeWidth="1.5" />
                <circle cx={l.cx} cy={l.cy} r="28" fill="url(#lanternGlow)" />
                <rect x={l.cx - 6} y={l.cy - 8} width="12" height="16" rx="4" fill="#ffe18a" stroke="#3c2638" strokeWidth="1.5" />
                <rect x={l.cx - 4} y={l.cy - 10} width="8" height="3" fill="#241528" />
                <rect x={l.cx - 4} y={l.cy + 7} width="8" height="3" fill="#241528" />
              </g>
            ))}
          </g>

          {/* Curved Wooden Arched Bridge (Lower Center) */}
          <g className="hero-bridge">
            {/* Bridge underside shadow */}
            <path
              d="M540,655 Q745,515 975,650 L975,674 Q745,548 540,678 Z"
              fill="#22152f"
            />
            {/* Main bridge deck */}
            <path
              d="M530,645 Q745,500 985,640 L978,660 Q745,522 536,662 Z"
              fill="url(#bridgeGrad)"
            />
            {/* Upper curved handrail */}
            <path
              d="M530,612 Q745,468 985,608"
              fill="none"
              stroke="#9a646e"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M530,612 Q745,468 985,608"
              fill="none"
              stroke="#f5c2d1"
              strokeWidth="1.5"
              strokeOpacity="0.45"
            />
            <path
              d="M532,628 Q745,484 983,624"
              fill="none"
              stroke="#653d4b"
              strokeWidth="3"
            />
            {/* Bridge posts */}
            {Array.from({ length: 13 }).map((_, idx) => {
              const t = idx / 12
              const x = 540 + t * 435
              const curve = -4 * t * (1 - t) * 140
              const yBase = 643 + curve
              return (
                <g key={idx}>
                  <line x1={x} y1={yBase - 33} x2={x} y2={yBase + 6} stroke="#5a3647" strokeWidth="5" />
                  <circle cx={x} cy={yBase - 35} r={idx === 0 || idx === 6 || idx === 12 ? 5 : 2.5} fill={idx === 6 ? '#ffd584' : '#7b4d5a'} />
                </g>
              )
            })}
            {/* Center bridge warm lantern glow */}
            <circle cx="757" cy="536" r="24" fill="url(#lanternGlow)" opacity="0.65" />
          </g>

          {/* Subtle Magical Energy Trail Arc following Ninja's Jump */}
          <path
            d="M322,540 Q462,326 618,370"
            fill="none"
            stroke="url(#ninjaTrail)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="10 8"
            className="hero-jump-arc"
          />
          <path
            d="M352,522 Q478,348 602,380"
            fill="none"
            stroke="url(#ninjaTrail)"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Tiny Glowing Magical Particles */}
          {sparkles.map((s, idx) => (
            <circle
              key={idx}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill={idx % 2 === 0 ? '#ffe5b8' : '#ffd0e6'}
              className="hero-sparkle"
              style={{ animationDelay: `${s.d}s` }}
            />
          ))}
        </svg>

        {/* Dynamic Mid-Air Jumping Ninja (separate motion layer for smooth scroll glide) */}
        <motion.div
          className="hero-ninja-wrap"
          style={reduce ? undefined : { x: ninjaX, y: ninjaY, rotate: ninjaRotation, scale: ninjaScale }}
        >
          <motion.svg viewBox="0 0 260 220" className="hero-ninja-svg">
            <defs>
              <linearGradient id="scarfGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1d1838" />
                <stop offset="50%" stopColor="#9d3c68" />
                <stop offset="100%" stopColor="#e87a9e" />
              </linearGradient>
              <linearGradient id="ninjaBody" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#262044" />
                <stop offset="55%" stopColor="#151229" />
                <stop offset="100%" stopColor="#0c0a1a" />
              </linearGradient>
              <filter id="ninjaRim" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="1.5" dy="-1.5" stdDeviation="2.5" floodColor="#ffcae0" floodOpacity="0.58" />
              </filter>
            </defs>

            {/* Long Dramatic Flowing Scarf */}
            <path
              className="ninja-scarf"
              d="M142,74 C106,82 88,118 48,108 C24,102 12,118 6,130 C24,126 42,118 68,125 C98,133 118,100 148,88 Z"
              fill="url(#scarfGrad)"
            />
            <path
              className="ninja-scarf-secondary"
              d="M140,78 C112,96 76,94 42,126 C64,116 92,116 122,102 Z"
              fill="#72294d"
              opacity="0.88"
            />

            {/* Main Stylized Ninja Body (Dynamic Mid-Air Leap) */}
            <motion.g filter="url(#ninjaRim)" style={{ opacity: poseLeap }}>
              {/* Back Extended Leg */}
              <path
                d="M118,122 L88,150 L54,160 L48,170 L66,170 L98,162 L134,132 Z"
                className="ninja-leg-back"
                fill="#110e24"
              />
              {/* Back Arm Reaching for Balance */}
              <path
                d="M138,88 L108,74 L84,60 L78,68 L104,88 L134,102 Z"
                className="ninja-arm-back"
                fill="#17122e"
              />
              {/* Torso pitched dynamically forward */}
              <path
                d="M136,78 L166,86 L152,130 L118,124 Z"
                fill="url(#ninjaBody)"
              />
              {/* Front Bent Knee & Shin */}
              <path
                d="M144,116 L186,120 L174,158 L160,156 L168,130 L138,130 Z"
                className="ninja-leg-front"
                fill="url(#ninjaBody)"
              />
              {/* Front Foot wrap */}
              <path d="M160,156 L176,158 L184,170 L164,168 Z" fill="#9c3c65" />
              {/* Back Foot wrap */}
              <path d="M48,170 L64,162 L68,172 L46,174 Z" fill="#9c3c65" />

              {/* Forward Arm angled for balance */}
              <path
                d="M162,88 L194,76 L218,86 L216,96 L190,88 L162,102 Z"
                className="ninja-arm-front"
                fill="url(#ninjaBody)"
              />
              {/* Subtle forearm wrap accent */}
              <path d="M196,77 L212,84 L208,92 L192,86 Z" fill="#a8446f" />

              {/* Flowing Waist Sash */}
              <path d="M122,114 Q142,124 156,118 L153,128 Q138,134 119,124 Z" fill="#b44572" />

              {/* Head, Hood & Face Mask */}
              <path
                d="M139,60 C139,44 154,36 168,42 C180,47 183,61 176,72 C170,80 154,84 143,76 Z"
                fill="url(#ninjaBody)"
              />
              {/* Headband Wrap */}
              <path d="M141,54 Q161,44 179,54 L178,61 Q161,52 141,62 Z" fill="#b44572" />
              {/* Focused glowing eyes slit */}
              <path d="M162,59 L174,56 L173,60 L162,62 Z" fill="#fff0f6" />
              {/* Moonlight edge rim on hood & shoulder */}
              <path
                d="M144,47 Q160,36 175,45"
                fill="none"
                stroke="#ffd8e8"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.82"
              />
              <path
                d="M165,86 L194,76"
                fill="none"
                stroke="#ffd8e8"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.65"
              />
            </motion.g>
            <motion.g filter="url(#ninjaRim)" style={{ opacity: poseTuck }}>
              <path d="M142,92 C118,82 103,62 82,54 C72,50 65,57 70,66 C92,84 103,110 128,120 Z" fill="url(#scarfGrad)" />
              <path d="M130,78 L160,82 L153,122 L122,116 Z" fill="url(#ninjaBody)" />
              <path d="M142,112 Q170,112 176,138 L160,151 L137,131 Z" fill="#151129" />
              <path d="M128,112 Q104,122 110,148 L130,158 L145,134 Z" fill="#1a1531" />
              <path d="M158,92 Q183,77 195,92 L181,108 L158,108 Z" fill="#17122e" />
              <path d="M130,88 Q109,68 98,84 L112,103 L136,105 Z" fill="#17122e" />
              <path d="M138,58 C138,42 153,34 168,40 C181,46 183,61 175,73 C168,82 151,82 141,73 Z" fill="url(#ninjaBody)" />
              <path d="M142,54 Q160,44 179,54 L178,61 Q160,52 142,62 Z" fill="#b44572" />
              <path d="M161,59 L174,56 L173,60 L162,62 Z" fill="#fff0f6" />
              <path d="M122,117 Q140,127 157,118 L153,130 Q137,137 119,126 Z" fill="#b44572" />
            </motion.g>
            <motion.g filter="url(#ninjaRim)" style={{ opacity: poseKick }}>
              <path d="M143,78 L169,86 L153,128 L121,119 Z" fill="url(#ninjaBody)" />
              <path d="M151,112 L184,94 L221,82 L232,89 L225,101 L185,112 L163,132 Z" fill="#17122e" />
              <path d="M221,82 L239,78 L249,86 L229,96 Z" fill="#a8446f" />
              <path d="M137,116 L115,145 L83,160 L74,170 L92,172 L124,158 L151,131 Z" fill="#110e24" />
              <path d="M141,91 L113,78 L89,65 L82,73 L108,94 L137,106 Z" fill="#17122e" />
              <path d="M145,61 C145,45 159,37 173,43 C185,49 186,63 178,74 C171,82 156,83 147,75 Z" fill="url(#ninjaBody)" />
              <path d="M147,55 Q165,45 182,55 L180,62 Q164,53 147,63 Z" fill="#b44572" />
              <path d="M165,60 L177,57 L176,61 L165,63 Z" fill="#fff0f6" />
              <path d="M137,112 Q154,120 169,110 L165,122 Q151,130 135,121 Z" fill="#b44572" />
              <path d="M148,76 C112,82 87,111 55,104 C34,100 22,111 14,122 C37,119 53,116 72,122 C104,132 124,100 153,90 Z" fill="url(#scarfGrad)" />
            </motion.g>
          </motion.svg>
        </motion.div>

        {/* Foreground Dark Violet Rocky Platforms & Right Stone Lantern */}
        <svg viewBox="0 0 1440 810" preserveAspectRatio="xMidYMax slice" className="hero-fg-rocks">
          {/* Left Elevated Jumping Rock Platform */}
          <path
            d="M-30,810 L-30,610 Q55,540 135,512 Q210,565 268,625 Q355,610 422,670 Q495,695 570,745 L1470,745 L1470,810 Z"
            fill="url(#fgRockGrad)"
          />
          {/* Rocky crag peak on far left */}
          <path
            d="M40,680 L118,506 L168,540 L212,678 Z"
            fill="#1f1537"
          />
          <path
            d="M118,506 L140,565 L124,638 L168,540 Z"
            fill="#342354"
            opacity="0.65"
          />

          {/* Right Rocky Outcrop with Stone Lantern (tōrō) */}
          <path
            d="M1070,748 Q1145,650 1235,628 Q1345,595 1470,635 L1470,810 L1070,810 Z"
            fill="#16102c"
          />
          <path
            d="M1135,685 Q1215,638 1288,655 Q1345,620 1435,675 L1435,765 L1135,765 Z"
            fill="#1e1538"
          />

          {/* Subtle dark-purple grass tufts */}
          <g fill="#2b1c48">
            <path d="M225,650 L215,618 L234,642 L242,612 L246,646 L262,626 L254,655 Z" />
            <path d="M475,718 L466,688 L484,712 L494,684 L496,718 Z" />
            <path d="M1125,696 L1116,668 L1134,689 L1145,664 L1146,698 Z" />
          </g>

          {/* Traditional Japanese Stone Lantern on far right rock ledge */}
          <g transform="translate(1245, 502)">
            <circle cx="48" cy="70" r="56" fill="url(#lanternGlow)" opacity="0.58" />
            {/* Base */}
            <polygon points="18,152 78,152 68,136 28,136" fill="#231938" />
            <rect x="37" y="88" width="22" height="50" fill="#1d1431" />
            {/* Platform */}
            <polygon points="18,90 78,90 70,82 26,82" fill="#2a1e42" />
            {/* Lightbox */}
            <rect x="30" y="54" width="36" height="28" fill="#1d1431" />
            <rect x="36" y="59" width="24" height="19" rx="2" fill="#ffcf77" className="hero-hearth-flicker" />
            <rect x="40" y="63" width="16" height="11" fill="#fff4c4" />
            {/* Curved Stone Roof */}
            <path d="M8,56 Q28,46 48,30 Q68,46 88,56 Z" fill="#271c3f" />
            <path d="M8,56 Q48,64 88,56" fill="none" stroke="#3c2b5e" strokeWidth="2" />
            <circle cx="48" cy="26" r="5" fill="#2e2148" />
          </g>

          {/* Fallen pink petals resting on foreground rocks */}
          <ellipse cx="290" cy="712" rx="7" ry="3.5" fill="#f7a8c4" opacity="0.65" transform="rotate(-12 290 712)" />
          <ellipse cx="328" cy="726" rx="5.5" ry="3" fill="#ffc4d6" opacity="0.55" transform="rotate(18 328 726)" />
          <ellipse cx="1098" cy="725" rx="6.5" ry="3.2" fill="#f7a8c4" opacity="0.6" transform="rotate(10 1098 725)" />
          <ellipse cx="1175" cy="698" rx="5" ry="2.8" fill="#ffc4d6" opacity="0.5" transform="rotate(-22 1175 698)" />
        </svg>
      </div>

      {/* Animated Floating Sakura Petals */}
      <SakuraPetals count={22} variant="hero" />

      {/* Subtle Bottom Fade blending seamlessly into About section */}
      <div className="hero-bottom-fade" aria-hidden="true" />

      {/* Hero Typography Overlay — placed cleanly in the uncluttered right-centre sky */}
      <motion.div
        className="hero-content"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <div className="hero-content-inner">
          <div className="hero-kicker">
            <span className="availability-dot" />
            <span>OPEN TO SOFTWARE / BACKEND OPPORTUNITIES</span>
          </div>

          <h1>
            <span className="hero-name-eyebrow">SONAKSHI CHOWGULE</span>
            <span className="hero-line">I build</span>
            <span className="hero-line hero-line-italic">
              with intent<span className="period">.</span>
            </span>
          </h1>

          <p className="hero-lead">
            Computer science student crafting clear products, thoughtful APIs, and dependable backend systems.
          </p>

          <div className="hero-cta-row">
            <a href="#work" className="hero-btn-primary">
              <Sparkles size={15} />
              <span>Explore projects</span>
              <ArrowDown size={15} />
            </a>
            <a
              href="https://github.com/chowgulesonakshi-lab"
              target="_blank"
              rel="noreferrer"
              className="hero-btn-ghost"
            >
              <span>GitHub</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </motion.div>

      {/* Bottom Minimal Metadata Bar */}
      <div className="hero-meta-bar">
        <span>PUNE, INDIA · 2026</span>
        <span className="hero-scroll-cue">
          SCROLL TO EXPLORE <ArrowDown size={12} />
        </span>
        <span>BACKEND / PRODUCT / SYSTEMS</span>
      </div>
    </section>
  )
}

export default KamuiHero
