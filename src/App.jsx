import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Asterisk,
  Code2, Github, Linkedin, Mail, Menu, X, Sparkles, MoveUpRight,
  Braces, Database, Layers3, Terminal, Trophy, MapPin
} from 'lucide-react'

const projects = [
  {
    number: '01',
    name: 'KharchaKlick',
    type: 'PRODUCT · FINTECH',
    description: 'A personal finance companion designed to make everyday money decisions feel a little less overwhelming.',
    stack: ['FastAPI', 'PostgreSQL', 'React', 'AI'],
    link: 'https://github.com/chowgulesonakshi-lab/KharchaKlick',
    accent: 'lilac',
    visual: 'finance',
    note: 'Making money make sense.'
  },
  {
    number: '02',
    name: 'Sentinel API',
    type: 'BACKEND · MONITORING',
    description: 'An API monitoring platform that checks endpoint health, surfaces incidents and helps make sense of failures.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'React'],
    link: 'https://github.com/chowgulesonakshi-lab/Sentinel_API',
    live: 'https://sentinel-api-iota-mauve.vercel.app/',
    accent: 'mint',
    visual: 'sentinel',
    note: 'A closer eye on your APIs.'
  },
  {
    number: '03',
    name: 'CraftVerse',
    type: 'HACKATHON · TEAM PROJECT',
    description: 'A house-design and costing experience bringing planning, visualisation and practical estimates together.',
    stack: ['Backend', '3D visualisation', 'Product thinking'],
    link: '',
    accent: 'peach',
    visual: 'craft',
    note: 'From an idea to a winning build.',
    award: '1ST PLACE · CRAFTVERSE 2.0'
  }
]

const skills = [
  { label: 'BACKEND', items: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'REST APIs'] },
  { label: 'FRONTEND', items: ['React', 'JavaScript', 'HTML & CSS', 'Tailwind CSS'] },
  { label: 'DATA & TOOLS', items: ['PostgreSQL', 'MySQL', 'Git & GitHub', 'Docker', 'AWS'] },
]

function SectionLabel({ children, number }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span><i /></div>
}

function ProjectVisual({ project }) {
  if (project.visual === 'finance') return (
    <div className="project-art finance-art" aria-hidden="true">
      <div className="art-top"><span>MONTHLY OVERVIEW</span><span>↗</span></div>
      <div className="art-amount">₹ 24,850<span>.00</span></div>
      <div className="art-caption">total tracked this month</div>
      <div className="art-bars">{[42, 68, 52, 83, 59, 94, 70, 48, 76, 58, 88, 64].map((h, i) => <i key={i} style={{height: h + '%'}} />)}</div>
      <div className="art-bottom"><span>SPENDING</span><b>↓ 12.4%</b><span>THIS MONTH</span></div>
      <span className="art-sticker">be money<br/>mindful ✳</span>
    </div>
  )
  if (project.visual === 'sentinel') return (
    <div className="project-art sentinel-art" aria-hidden="true">
      <div className="terminal-head"><span /><span /><span /><b>sentinel / health-check</b></div>
      <div className="terminal-body">
        <p><em>$</em> sentinel status --all</p>
        <p><i className="pulse-dot" /> api-gateway <strong>OPERATIONAL</strong></p>
        <p><i className="pulse-dot" /> auth-service <strong>OPERATIONAL</strong></p>
        <p><i className="pulse-dot warn" /> billing-api <strong className="warn-text">INVESTIGATING</strong></p>
        <div className="terminal-rule" />
        <p className="terminal-muted">3 endpoints checked · 1 incident tracked</p>
        <p><em>↳</em> monitoring the things that matter<span className="cursor">_</span></p>
      </div>
    </div>
  )
  return (
    <div className="project-art craft-art" aria-hidden="true">
      <div className="craft-sun" />
      <div className="craft-house"><div className="roof" /><div className="house-body"><i /><i /><b /></div></div>
      <div className="craft-note">space to<br/><em>imagine.</em></div>
      <div className="craft-coordinate">18° 27' N<br/>73° 50' E</div>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const reveal = reduceMotion ? {} : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.18 }, transition: { duration: 0.65, ease: 'easeOut' } }
  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <nav className="nav">
        <a className="wordmark" href="#home" onClick={closeMenu}>sonakshi<span>.</span></a>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#about" onClick={closeMenu}>A little about me</a>
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#playground" onClick={closeMenu}>What I use</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Say hello <ArrowUpRight size={14}/></a>
        </div>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="hero-meta"><span><i className="availability-dot"/> OPEN TO OPPORTUNITIES</span><span>PUNE, INDIA · 2026</span></div>
        <div className="hero-content">
          <motion.div {...reveal} className="hero-kicker"><Sparkles size={15}/> DEVELOPER, DESIGN-OBSERVER & CURIOUS HUMAN</motion.div>
          <motion.h1 {...reveal} transition={{delay:.08,duration:.7}}>I make the<br/>digital feel <span className="script-word">human<span className="scribble">✳</span></span><span className="period">.</span></motion.h1>
          <motion.div {...reveal} transition={{delay:.16,duration:.7}} className="hero-bottom">
            <p>Hey, I'm Sonakshi — a computer science student who loves turning curious ideas into useful things on the internet.</p>
            <a href="#work" className="round-link" aria-label="Explore selected work"><ArrowDown size={21}/></a>
          </motion.div>
        </div>
        <div className="hero-side-note">THINK · BUILD · ITERATE <Asterisk size={13}/></div>
        <div className="hero-index"><span>SC / PORTFOLIO</span><span>01 — 04</span></div>
      </section>

      <section className="intro section-wrap" id="about">
        <SectionLabel number="01">A LITTLE INTRODUCTION</SectionLabel>
        <motion.div {...reveal} className="intro-layout">
          <h2>Curious by nature.<br/><span>Builder by choice.</span></h2>
          <div className="intro-copy">
            <p className="intro-lead">I’m a Computer Science Engineering student at MIT World Peace University, Pune, graduating in 2028.</p>
            <p>I enjoy working where thoughtful problem-solving meets software engineering — especially backend systems, APIs and products that solve a real-world problem.</p>
            <p>When I'm not building, I'm usually learning something new, untangling a tricky bug or collecting ideas for the next thing to make.</p>
            <div className="signature">nice to meet you <span>✳</span></div>
          </div>
        </motion.div>
        <div className="intro-foot"><span>LEARNING IN PUBLIC, BUILDING WITH INTENT.</span><span>SC — 2026</span></div>
      </section>

      <section className="work section-wrap" id="work">
        <SectionLabel number="02">THINGS I'VE PUT INTO THE WORLD</SectionLabel>
        <div className="work-heading"><h2>Selected <em>work.</em></h2><p>A few experiments, challenges<br/>and ideas turned into products.</p></div>
        <div className="project-list">
          {projects.map((project, index) => (
            <motion.article {...reveal} className={`project-card ${project.accent}`} key={project.number}>
              <div className="project-topline"><span>{project.number} / {project.type}</span><span>{project.award || 'INDEPENDENT BUILD'}</span></div>
              <ProjectVisual project={project}/>
              <div className="project-info">
                <div><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div></div>
                <div className="project-actions">
                  <span className="project-note">{project.note}</span>
                  {project.link && <a href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>SOURCE <ArrowUpRight size={15}/></a>}
                  {project.live && <a href={project.live} target="_blank" rel="noreferrer">LIVE SITE <ArrowUpRight size={15}/></a>}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="recognition">
        <div className="recognition-inner">
          <div className="recognition-icon"><Trophy size={22}/></div>
          <div><span className="eyebrow">A MOMENT WORTH KEEPING</span><h2>Built together.<br/><em>Won together.</em></h2><p>Our team secured 1st place at CraftVerse 2.0, a 24-hour national hackathon — taking an idea for smarter house design and costing from concept to working experience.</p></div>
          <div className="award-mark"><span>01</span><small>FIRST<br/>PLACE</small></div>
        </div>
      </section>

      <section className="toolkit section-wrap" id="playground">
        <SectionLabel number="03">MY EVERYDAY TOOLKIT</SectionLabel>
        <div className="toolkit-heading"><h2>Tools are just<br/><em>the beginning.</em></h2><p>I like understanding how the pieces fit together — from the first request to the data behind it.</p></div>
        <div className="skill-grid">
          {skills.map((group, i) => <motion.div {...reveal} className="skill-group" key={group.label}><span className="skill-number">0{i+1}</span><h3>{group.label}</h3><div>{group.items.map(item => <span key={item}>{item}</span>)}</div></motion.div>)}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-doodle">✳</div>
        <SectionLabel number="04">YOUR TURN</SectionLabel>
        <div className="contact-content"><span className="eyebrow">HAVE A GOOD ONE IN MIND?</span><h2>Let's make<br/><em>something matter.</em></h2><p>Have a project, an opportunity or just want to talk about building things? My inbox is open.</p><a className="contact-cta" href="https://www.linkedin.com/in/sonakshi-chowgule-2088bb32b/" target="_blank" rel="noreferrer">LET'S CONNECT <MoveUpRight size={18}/></a></div>
        <div className="contact-bottom"><a href="https://github.com/chowgulesonakshi-lab" target="_blank" rel="noreferrer"><Github size={17}/> GITHUB</a><a href="https://www.linkedin.com/in/sonakshi-chowgule-2088bb32b/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LINKEDIN</a><a href="#home">BACK TO TOP ↑</a></div>
      </section>
      <footer><a className="wordmark" href="#home">sonakshi<span>.</span></a><span>MADE WITH CURIOSITY & A LITTLE TOO MUCH COFFEE.</span><span>© 2026</span></footer>
    </main>
  )
}

export default App