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
