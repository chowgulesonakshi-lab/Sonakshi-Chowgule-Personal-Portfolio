import React from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

function ContinuousWorld({ sectionRefs = {} }) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const p = useSpring(scrollYProgress, { stiffness: 65, damping: 24, restDelta: 0.001 })
  const { scrollYProgress: about } = useScroll({ target: sectionRefs.about, offset: ['start end', 'end start'] })
  const { scrollYProgress: projects } = useScroll({ target: sectionRefs.projects, offset: ['start end', 'end start'] })
  const { scrollYProgress: skills } = useScroll({ target: sectionRefs.skills, offset: ['start end', 'end start'] })
  const { scrollYProgress: contact } = useScroll({ target: sectionRefs.contact, offset: ['start end', 'end start'] })
  const portalSpin = useTransform(p, [0, 1], [0, 250])
  const portalScale = useTransform(p, [0, .45, 1], [1, 1.18, .92])
  const portalX = useTransform(p, [0, .5, 1], ['10vw', '-8vw', '8vw'])
  const portalOpacity = useTransform(p, [0, .12, .8, 1], [.95, .78, .7, .96])
  const grove = useTransform(about, [0, .16, .82, 1], [0, 1, 1, 0])
  const fortress = useTransform(projects, [0, .16, .82, 1], [0, 1, 1, 0])
  const ridge = useTransform(skills, [0, .16, .82, 1], [0, 1, 1, 0])
  const clearing = useTransform(contact, [0, .16, 1], [0, 1, 1])
  const floatY = useTransform(p, [0, 1], ['-3vh', '4vh'])
  return (
    <div className="continuous-world kamui-world" aria-hidden="true">
      <div className="kamui-nebula nebula-one" />
      <div className="kamui-nebula nebula-two" />
      <div className="kamui-stars" />
      <motion.div className="kamui-portal" style={reduce ? { opacity: .8 } : { rotate: portalSpin, scale: portalScale, x: portalX, opacity: portalOpacity }}>
        <div className="portal-outer" /><div className="portal-mid" /><div className="portal-core" />
        <i className="portal-rift rift-one" /><i className="portal-rift rift-two" /><i className="portal-rift rift-three" />
      </motion.div>
      <motion.div className="kamui-shard-field" style={reduce ? undefined : { y: floatY }}>
        {Array.from({ length: 17 }, (_, i) => <i key={i} className={`kamui-shard shard-${i % 6}`} style={{ '--i': i }} />)}
      </motion.div>
      <div className="kamui-horizon" />
      <motion.div className="dimension-scene scene-grove" style={{ opacity: grove }}><span className="scene-label">01 / THE VEILED GROVE</span><i /><i /><i /><i /><i /></motion.div>
      <motion.div className="dimension-scene scene-fortress" style={{ opacity: fortress }}><span className="scene-label">02 / THE FORGOTTEN KEEP</span><div className="keep-roof" /><div className="keep-body" /><div className="keep-window" /></motion.div>
      <motion.div className="dimension-scene scene-ridge" style={{ opacity: ridge }}><span className="scene-label">03 / ABOVE THE CLOUD SEA</span><div className="ridge-peak peak-a" /><div className="ridge-peak peak-b" /><div className="ridge-peak peak-c" /></motion.div>
      <motion.div className="dimension-scene scene-clearing" style={{ opacity: clearing }}><span className="scene-label">04 / THE RETURN</span><div className="clearing-ring" /></motion.div>
      <div className="kamui-vignette" />
      <div className="kamui-grain" />
    </div>
  )
}
export default ContinuousWorld
