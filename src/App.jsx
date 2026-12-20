import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronRight,
  Github,
  Linkedin,
  Menu,
  MoveUpRight,
  X,
} from 'lucide-react'
import KamuiHero from './components/KamuiHero'
import ProjectArtwork from './components/ProjectArtwork'
import SakuraPetals from './components/SakuraPetals'
import { approachSteps, projects, skillNotes, skills } from './data/portfolio'

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={reduce ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SceneBackdrop({ scene }) {
  const sceneRef = React.useRef(null)
  const pointerX = useSpring(useMotionValue(0), { stiffness: 70, damping: 22 })
  const pointerY = useSpring(useMotionValue(0), { stiffness: 70, damping: 22 })
  const { scrollYProgress } = useScroll({ target: sceneRef, offset: ['start end', 'end start'] })
  const drift = useTransform(scrollYProgress, [0, 1], [42, -42])
  const backY = useTransform(pointerY, (v) => v * -0.35)
  const backX = useTransform(pointerX, (v) => v * -0.45)
  const midY = useTransform(pointerY, (v) => v * 0.55)
  const frontX = useTransform(pointerX, (v) => v * 1.5)
  const frontY = useTransform(pointerY, (v) => v * 1.2)
  const backgroundY = useTransform([drift, backY], ([a, b]) => a + b)

  useEffect(() => {
    const section = sceneRef.current?.parentElement
    if (!section) return undefined
    const move = (event) => {
      const rect = section.getBoundingClientRect()
      pointerX.set((event.clientX - rect.left - rect.width / 2) / 22)
      pointerY.set((event.clientY - rect.top - rect.height / 2) / 22)
    }
    const leave = () => { pointerX.set(0); pointerY.set(0) }
    section.addEventListener('pointermove', move, { passive: true })
    section.addEventListener('pointerleave', leave)
    return () => {
      section.removeEventListener('pointermove', move)
      section.removeEventListener('pointerleave', leave)
    }
  }, [pointerX, pointerY])

  return (
    <div ref={sceneRef} className={`section-scene scene-${scene}`} aria-hidden="true">
      <motion.div className="scene-back-layer" style={{ y: backgroundY, x: backX }} />
      <motion.div className="scene-mid-layer" style={{ x: pointerX, y: midY }} />
      <motion.div className="scene-front-layer" style={{ x: frontX, y: frontY }} />
      <div className="scene-grain" />
    </div>
  )
}

function SectionLabel({ n, children }) {
  return (
    <div className="section-label">
      <span>{n}</span>
      <span>{children}</span>
      <i />
    </div>
  )
}

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Projects' },
  { href: '#approach', label: 'Approach' },
  { href: '#toolkit', label: 'Toolkit' },
]


function ScrollShinobi() {
  const { scrollYProgress } = useScroll()
  const x = useTransform(scrollYProgress, [0, .16, .34, .52, .7, .88, 1], ['-2vw', '8vw', '21vw', '35vw', '48vw', '61vw', '68vw'])
  const y = useTransform(scrollYProgress, [0, .1, .2, .3, .4, .5, .6, .7, .8, .9, 1], ['1vh', '-4vh', '5vh', '-10vh', '1vh', '-8vh', '4vh', '-9vh', '2vh', '-5vh', '0vh'])
  const rotate = useTransform(scrollYProgress, [0, .18, .34, .5, .66, .82, 1], [0, -12, -170, -360, -545, -700, -720])
  const crouch = useTransform(scrollYProgress, [0, .08, .16, .24], [1, 1, 0, 0])
  const tuck = useTransform(scrollYProgress, [.18, .28, .4, .48], [0, 1, 1, 0])
  const kick = useTransform(scrollYProgress, [.42, .54, .68, .76], [0, 1, 1, 0])
  const land = useTransform(scrollYProgress, [.72, .84, .94, 1], [0, 1, 1, 1])
  const opacity = useTransform(scrollYProgress, [0, .035, .94, 1], [.98, .94, .88, .58])
  return (
    <motion.div className="scroll-shinobi" style={{ x, y, rotate, opacity }} aria-hidden="true">
      <svg viewBox="0 0 260 230" role="presentation">
        <defs>
          <linearGradient id="arashi-hood" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#51445f"/><stop offset=".42" stopColor="#252334"/><stop offset="1" stopColor="#0b0c13"/></linearGradient>
          <linearGradient id="arashi-cloth" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#343147"/><stop offset=".48" stopColor="#171724"/><stop offset="1" stopColor="#080a11"/></linearGradient>
          <linearGradient id="arashi-sash" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#29283b"/><stop offset=".52" stopColor="#62506a"/><stop offset="1" stopColor="#171725"/></linearGradient>
          <linearGradient id="arashi-steel" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#4e5966"/><stop offset=".5" stopColor="#d0d0c8"/><stop offset="1" stopColor="#59616d"/></linearGradient>
          <filter id="arashi-glow"><feGaussianBlur stdDeviation="2.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        {/* long split scarf tails */}
        <g className="arashi-ribbons" fill="url(#arashi-sash)">
          <path d="M145 72 C181 39 191 13 236 4 C214 25 216 47 184 77 C218 63 237 68 257 52 C236 83 209 92 173 91 L145 99Z"/>
          <path d="M139 80 C178 81 193 108 226 111 C202 119 184 111 160 105 C188 130 189 151 211 165 C176 154 157 131 132 108Z" opacity=".86"/>
          <path d="M124 75 C93 51 84 30 49 20 C71 45 63 61 101 91Z" opacity=".7"/>
        </g>
        {/* crouched / ready pose */}
        <motion.g style={{opacity:crouch}} className="arashi-pose">
          <path d="M100 78 Q119 49 151 65 L171 101 L153 137 L103 132 L82 108Z" fill="url(#arashi-cloth)" stroke="#62566a" strokeWidth="2"/>
          <path d="M105 81 Q113 43 144 38 Q174 37 185 68 L168 93 L137 104 L111 96Z" fill="url(#arashi-hood)" stroke="#76647b" strokeWidth="2"/>
          <path d="M116 76 Q143 59 169 70 L159 91 Q139 98 118 91Z" fill="#090b12"/>
          <path d="M123 82 L145 76 L137 84 L121 87Z M151 78 L169 80 L157 86 L145 84Z" fill="#f3b85d" filter="url(#arashi-glow)"/>
          <path d="M96 101 L63 124 L31 130 L22 145 L42 151 L84 139 L117 124Z" fill="#171725" stroke="#484256" strokeWidth="2"/>
          <path d="M151 111 L178 131 L196 157 L184 171 L163 151 L137 134Z" fill="#11121d" stroke="#484256" strokeWidth="2"/>
          <path d="M113 126 Q93 147 76 163 L54 166 L43 181 L68 184 L106 170 L137 143Z" fill="#242236" stroke="#62566a" strokeWidth="2"/>
          <path d="M144 132 Q160 153 158 176 L145 193 L123 184 L127 161 L117 139Z" fill="#11121c" stroke="#51485c" strokeWidth="2"/>
          <path d="M42 180 L26 193 L57 198 L76 188 L67 181Z M145 188 L133 203 L160 211 L178 198 L164 187Z" fill="#090b12" stroke="#777080" strokeWidth="2"/>
          <path d="M91 104 L115 116 L145 116 L161 105 L151 128 L120 137 L96 126Z" fill="#3a3348" opacity=".8"/>
          <path d="M81 115 L108 127 L92 144 L72 137Z" fill="#252337" stroke="#5e5367" strokeWidth="1.5"/>
          {/* back sword */}
          <path d="M172 108 L231 38" stroke="#080910" strokeWidth="9" strokeLinecap="round"/>
          <path d="M174 106 L234 34" stroke="url(#arashi-steel)" strokeWidth="3.2" strokeLinecap="round"/>
          <path d="M165 113 L181 96" stroke="#a58a63" strokeWidth="5" strokeLinecap="round"/>
          {/* front blade */}
          <path d="M58 172 L10 214" stroke="#0a0b12" strokeWidth="8" strokeLinecap="round"/>
          <path d="M59 170 L8 216" stroke="url(#arashi-steel)" strokeWidth="2.8" strokeLinecap="round"/>
        </motion.g>
        {/* compact tucked somersault */}
        <motion.g style={{opacity:tuck}} className="arashi-pose">
          <path d="M102 76 Q132 48 160 70 L174 101 L149 128 L105 120 L83 98Z" fill="url(#arashi-cloth)" stroke="#5d5268" strokeWidth="2"/>
          <path d="M108 72 Q112 37 145 34 Q175 36 183 68 L162 93 L128 95Z" fill="url(#arashi-hood)" stroke="#79677f" strokeWidth="2"/>
          <path d="M119 76 L151 68 L171 76 L158 89 L126 88Z" fill="#090b12"/>
          <path d="M125 81 L146 75 L139 84 L123 86Z M151 77 L169 79 L156 85 L145 83Z" fill="#f4bd65" filter="url(#arashi-glow)"/>
          <path d="M101 111 Q69 92 81 67 L99 60 Q112 88 139 91 L154 112 L137 133Z" fill="#1c1b2b" stroke="#51475e" strokeWidth="2"/>
          <path d="M144 111 Q180 95 191 119 L181 137 Q159 128 143 145 L125 130Z" fill="#10111b" stroke="#51475e" strokeWidth="2"/>
          <path d="M111 124 Q92 145 110 163 L133 164 L145 140Z M146 126 Q165 143 151 164 L133 171 L130 145Z" fill="#252236" stroke="#655970" strokeWidth="2"/>
          <path d="M174 102 L224 48" stroke="url(#arashi-steel)" strokeWidth="3.5" strokeLinecap="round"/>
        </motion.g>
        {/* extended aerial kick */}
        <motion.g style={{opacity:kick}} className="arashi-pose">
          <path d="M101 79 Q124 50 153 67 L171 105 L145 133 L101 124 L83 100Z" fill="url(#arashi-cloth)" stroke="#5c5268" strokeWidth="2"/>
          <path d="M109 76 Q115 40 145 36 Q174 38 183 68 L161 94 L129 97Z" fill="url(#arashi-hood)" stroke="#77647c" strokeWidth="2"/>
          <path d="M119 78 L150 69 L170 78 L158 90 L125 89Z" fill="#080a11"/>
          <path d="M125 82 L146 76 L138 85 L123 87Z M151 78 L169 80 L157 86 L145 84Z" fill="#f4bd65" filter="url(#arashi-glow)"/>
          <path d="M147 112 L181 93 L211 57 L228 62 L219 83 L188 119 L157 138Z" fill="#171725" stroke="#554b61" strokeWidth="2"/>
          <path d="M211 58 L239 43 L247 52 L229 72Z" fill="#292638" stroke="#6c6074" strokeWidth="1.5"/>
          <path d="M102 111 L73 132 L43 127 L29 139 L47 151 L85 147 L119 128Z" fill="#11121d" stroke="#4c455a" strokeWidth="2"/>
          <path d="M113 125 L91 155 L72 169 L54 166 L62 151 L91 126Z" fill="#242236" stroke="#5a5065" strokeWidth="2"/>
          <path d="M173 106 L228 49" stroke="url(#arashi-steel)" strokeWidth="3.5" strokeLinecap="round"/>
        </motion.g>
        {/* landing silhouette */}
        <motion.g style={{opacity:land}} className="arashi-pose">
          <path d="M100 80 Q122 54 151 70 L164 110 L143 141 L100 129 L81 105Z" fill="url(#arashi-cloth)" stroke="#5c5268" strokeWidth="2"/>
          <path d="M108 78 Q113 42 145 39 Q174 40 182 70 L160 96 L128 98Z" fill="url(#arashi-hood)" stroke="#77647c" strokeWidth="2"/>
          <path d="M118 80 L150 72 L169 80 L156 92 L124 91Z" fill="#080a11"/>
          <path d="M124 84 L145 78 L138 87 L122 89Z M151 80 L168 82 L156 88 L145 86Z" fill="#f4bd65" filter="url(#arashi-glow)"/>
          <path d="M103 117 L79 145 L48 159 L39 174 L60 179 L99 160 L128 137Z" fill="#171725" stroke="#554b61" strokeWidth="2"/>
          <path d="M144 123 L163 149 L190 159 L190 174 L169 177 L139 159 L122 139Z" fill="#10111b" stroke="#554b61" strokeWidth="2"/>
          <path d="M90 99 L62 114 L44 111 L39 101 L65 87 L101 83Z" fill="#242236" stroke="#5b5065" strokeWidth="2"/>
          <path d="M154 101 L180 112 L201 103 L207 114 L181 130 L151 119Z" fill="#191a27" stroke="#5b5065" strokeWidth="2"/>
          <path d="M174 109 L228 53" stroke="url(#arashi-steel)" strokeWidth="3.5" strokeLinecap="round"/>
        </motion.g>
      </svg>
      <span className="shinobi-impact" />
    </motion.div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [projectFilter, setProjectFilter] = useState('ALL')
  const [activeSkill, setActiveSkill] = useState('')

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const ids = ['home', 'about', 'work', 'approach', 'toolkit', 'contact']
      let current = 'home'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= 160) current = id
      }
      setActiveSection(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const visibleProjects =
    projectFilter === 'ALL'
      ? projects
      : projects.filter((p) => p.category === projectFilter)

  const close = () => setMenuOpen(false)

  return (
    <main className="portfolio-main">\n      <ScrollShinobi />
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />

      {/* Glass Twilight Navigation */}
      <nav className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
        <a className="wordmark" href="#home" onClick={close}>
          sonakshi<span>.</span>
        </a>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => {
            const id = item.href.slice(1)
            return (
              <a
                key={item.href}
                href={item.href}
                className={activeSection === id ? 'active' : ''}
                onClick={close}
              >
                {item.label}
              </a>
            )
          })}
          <a className="nav-contact" href="#contact" onClick={close}>
            Let&apos;s talk <ArrowUpRight size={14} />
          </a>
        </div>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Kamui-Inspired Japanese Fantasy Sunset Hero */}
      <KamuiHero />

      {/* Ambient Petals & Nightscape Container */}
      <div className="night-world">
        <SakuraPetals count={10} variant="ambient" />

        {/* 01 — About */}
        <section className="intro section-wrap" id="about">
          <SceneBackdrop scene="bamboo" />
          <SectionLabel n="01">A LITTLE ABOUT ME</SectionLabel>
          <Reveal className="intro-layout">
            <div className="intro-left">
              <h2>
                Curious by nature.
                <br />
                <span>Serious about the craft.</span>
              </h2>
              <div className="intro-stats">
                <div>
                  <small>EDUCATION</small>
                  <b>MIT WPU, Pune · 2028</b>
                </div>
                <div>
                  <small>FOCUS</small>
                  <b>Backend &amp; Systems</b>
                </div>
                <div>
                  <small>PROJECTS</small>
                  <b>3 Public Builds</b>
                </div>
              </div>
            </div>

            <div className="intro-copy">
              <p className="intro-lead">
                I’m a Computer Science Engineering student at MIT World Peace University, Pune, graduating in 2028.
              </p>
              <p>
                My strongest pull is towards backend and software development: designing APIs, working with data, understanding how services fit together, and making the whole thing dependable.
              </p>
              <p>
                I learn by building. Each project gives me a new system to understand, a problem to untangle and a reason to get a little better at the craft.
              </p>
              <div className="signature">still curious, always building <span>✳</span></div>
            </div>
          </Reveal>
          <div className="intro-foot">
            <span>JAVA · PYTHON · SYSTEMS · PRODUCT THINKING</span>
            <span>SC — 2026</span>
          </div>
        </section>

        {/* 02 — Selected Work */}
        <section className="work section-wrap" id="work">
          <SceneBackdrop scene="moon-gate" />
          <SectionLabel n="02">SELECTED WORK / SOURCE INCLUDED</SectionLabel>
          <div className="work-heading">
            <h2>
              Selected work.
              <br />
              <em>Built with intent.</em>
            </h2>
            <p>
              Not just a list of technologies.
              <br />
              A look at the problems, decisions
              <br />
              and systems behind each build.
            </p>
          </div>

          <div className="project-filters" role="group" aria-label="Filter projects">
            {['ALL', 'PRODUCT', 'BACKEND', 'INFRA'].map((filter) => {
              const count =
                filter === 'ALL'
                  ? projects.length
                  : projects.filter((p) => p.category === filter).length
              return (
                <button
                  key={filter}
                  type="button"
                  className={projectFilter === filter ? 'active' : ''}
                  onClick={() => setProjectFilter(filter)}
                  aria-pressed={projectFilter === filter}
                >
                  {filter}
                  <span>{count}</span>
                </button>
              )
            })}
          </div>

          <div className="project-list">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((p, i) => (
                <motion.article
                  layout
                  key={p.number}
                  className={`project-card project-${p.tone}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="project-topline">
                    <span>
                      {p.number} / {p.eyebrow}
                    </span>
                    <span>CASE FILE — 0{i + 1}</span>
                  </div>

                  <ProjectArtwork project={p} />

                  <div className="project-info">
                    <div className="project-main">
                      <div className="project-title-line">
                        <h3>{p.name}</h3>
                        <span>0{i + 1}</span>
                      </div>
                      <p className="project-summary">{p.summary}</p>
                      <p className="project-story">{p.story}</p>

                      <div className="project-facts">
                        {p.facts.map((f) => (
                          <div key={f.label}>
                            <small>{f.label}</small>
                            <b>{f.value}</b>
                          </div>
                        ))}
                      </div>

                      <div className="project-features">
                        <span>WHAT&apos;S INSIDE</span>
                        {p.features.map((f) => (
                          <div key={f}>
                            <ChevronRight size={13} />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>

                      {p.caveat && (
                        <p className="project-caveat">
                          <b>Honest build note</b> — {p.caveat}
                        </p>
                      )}

                      <div className="tag-list">
                        {p.stack.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </div>

                    <div className="project-actions">
                      <a
                        className="source-link"
                        href={p.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Github size={16} />
                        <span>VIEW SOURCE</span>
                        <ArrowUpRight size={15} />
                      </a>
                      {p.live && (
                        <a
                          className="live-link"
                          href={p.live}
                          target="_blank"
                          rel="noreferrer"
                        >
                          OPEN LIVE PROJECT <ArrowUpRight size={14} />
                        </a>
                      )}
                      <span className="project-note">Made to learn. Built to work.</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* 03 — Engineering Approach */}
        <section className="approach" id="approach">
          <SceneBackdrop scene="ink-mountains" />
          <div className="approach-inner">
            <SectionLabel n="03">MY ENGINEERING APPROACH</SectionLabel>
            <div className="approach-heading">
              <h2>
                Think deeply.
                <br />
                <em>Build deliberately.</em>
              </h2>
              <p>
                I’m interested in the details that make a project hold together — not only the demo that makes it look finished.
              </p>
            </div>

            <div className="process-grid">
              {approachSteps.map((step, i) => {
                const Icon = step.icon
                return (
                  <Reveal className="process-card" key={step.number} delay={i * 0.06}>
                    <span className="process-num">{step.number}</span>
                    <div className="process-icon">
                      <Icon size={22} />
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.copy}</p>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* 04 — Tools & Technologies */}
        <section className="toolkit section-wrap" id="toolkit">
          <SceneBackdrop scene="constellation" />
          <SectionLabel n="04">TOOLS &amp; TECHNOLOGIES</SectionLabel>
          <div className="toolkit-heading">
            <h2>
              Tools in my
              <br />
              <em>everyday kit.</em>
            </h2>
            <p>
              Tools change. The fundamentals
              <br />
              and the willingness to learn
              <br />
              are what I keep investing in.
            </p>
          </div>

          <div className="skill-grid">
            {skills.map((g, i) => {
              const Icon = g.icon
              return (
                <Reveal className="skill-group" key={g.title} delay={i * 0.08}>
                  <div className="skill-group-head">
                    <Icon size={22} />
                    <span>0{i + 1}</span>
                  </div>
                  <h3>{g.title}</h3>
                  <small>{g.sub}</small>
                  <div className="skill-chips">
                    {g.items.map((x) => (
                      <button
                        type="button"
                        className={activeSkill === x ? 'selected' : ''}
                        key={x}
                        onClick={() => setActiveSkill(activeSkill === x ? '' : x)}
                        aria-pressed={activeSkill === x}
                      >
                        {x}
                      </button>
                    ))}
                  </div>
                </Reveal>
              )
            })}
          </div>

          <div
            className={`skill-detail ${activeSkill ? 'visible' : ''}`}
            aria-live="polite"
          >
            {activeSkill ? (
              <>
                <span className="skill-detail-label">SELECTED TOOL</span>
                <b>{activeSkill}</b>
                <small>{skillNotes[activeSkill]}</small>
              </>
            ) : (
              <>
                <span className="skill-detail-label">INTERACTIVE TOOLKIT</span>
                <b>Pick a technology.</b>
                <small>Tap any skill above to see how I use it in real builds.</small>
              </>
            )}
          </div>
        </section>
      </div>

      {/* 05 — Moonlit Closing Contact Vista */}
      <section className="contact" id="contact">
        <div className="contact-moon" aria-hidden="true" />
        <div className="contact-ridge" aria-hidden="true" />
        <div className="contact-inner">
          <SectionLabel n="05">HAVE SOMETHING IN MIND?</SectionLabel>
          <div className="contact-content">
            <span className="eyebrow">
              INTERNSHIPS · COLLABORATIONS · GOOD CONVERSATIONS
            </span>
            <h2>
              Have a good
              <br />
              <em>problem to solve?</em>
            </h2>
            <p>
              I’m looking for opportunities to contribute, learn from good engineering teams and work on software that solves real problems.
            </p>
            <a
              className="contact-cta"
              href="https://www.linkedin.com/in/sonakshi-chowgule-2088bb32b/"
              target="_blank"
              rel="noreferrer"
            >
              <span>CONNECT ON LINKEDIN</span>
              <MoveUpRight size={18} />
            </a>
          </div>

          <div className="contact-bottom">
            <a
              href="https://github.com/chowgulesonakshi-lab"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} /> GITHUB
            </a>
            <a
              href="https://www.linkedin.com/in/sonakshi-chowgule-2088bb32b/"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={16} /> LINKEDIN
            </a>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
        </div>
      </section>

      <footer>
        <a className="wordmark" href="#home">
          sonakshi<span>.</span>
        </a>
        <span>DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</span>
        <span>© 2026</span>
      </footer>
    </main>
  )
}

export default App
