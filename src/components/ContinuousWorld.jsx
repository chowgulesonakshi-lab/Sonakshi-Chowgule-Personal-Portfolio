import React from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

function ContinuousWorld({ sectionRefs = {} }) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const drift = useTransform(scrollYProgress, [0, 1], ['0px', '-90px'])
  const { scrollYProgress: about } = useScroll({ target: sectionRefs.about, offset: ['start end', 'end start'] })
  const { scrollYProgress: projects } = useScroll({ target: sectionRefs.projects, offset: ['start end', 'end start'] })
  const { scrollYProgress: skills } = useScroll({ target: sectionRefs.skills, offset: ['start end', 'end start'] })
  const { scrollYProgress: contact } = useScroll({ target: sectionRefs.contact, offset: ['start end', 'end start'] })
  const grove = useTransform(about, [0, .18, .8, 1], [0, 1, 1, 0])
  const temple = useTransform(projects, [0, .18, .8, 1], [0, 1, 1, 0])
  const ridge = useTransform(skills, [0, .18, .8, 1], [0, 1, 1, 0])
  const returnGlow = useTransform(contact, [0, .2, 1], [0, 1, 1])
  return (
    <div className="continuous-world illustrated-world" aria-hidden="true">
      <motion.div className="valley-artwork" style={reduce ? undefined : { y: drift }} />
      <div className="valley-colour-grade" />
      <motion.div className="world-atmosphere atmosphere-grove" style={{ opacity: grove }} />
      <motion.div className="world-atmosphere atmosphere-temple" style={{ opacity: temple }} />
      <motion.div className="world-atmosphere atmosphere-ridge" style={{ opacity: ridge }} />
      <motion.div className="world-atmosphere atmosphere-return" style={{ opacity: returnGlow }} />
      <div className="petal-layer">
        {Array.from({ length: 14 }, (_, i) => <i key={i} style={{ '--petal': i }} />)}
      </div>
      <div className="world-art-vignette" />
    </div>
  )
}
export default ContinuousWorld
