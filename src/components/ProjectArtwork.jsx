import React from 'react'

function ProjectArtwork({ project }) {
  const type = project.kind === 'finance' ? 'finance' : project.kind === 'sentinel' ? 'sentinel' : 'cloud'
  const labels = {
    finance: ['01 / PERSONAL FINANCE', '₹', 'Make money', 'make sense.'],
    sentinel: ['02 / API OBSERVABILITY', '◎', 'Know when', 'systems drift.'],
    cloud: ['03 / CLOUD ENGINEERING', '▱', 'Files, from', 'API to cloud.'],
  }
  const item = labels[type]
  return (
    <div className={`ink-plate kamui-project-art plate-${type}`} aria-hidden="true">
      <div className="art-portal"><i /><i /><i /></div>
      <div className="art-symbol">{item[1]}</div>
      <div className="art-grid-lines" />
      <div className="ink-plate-meta"><span>{item[0]}</span><small>{project.number} / 03</small></div>
      <div className="ink-plate-title">{item[2]}<br /><em>{item[3]}</em></div>
    </div>
  )
}
export default ProjectArtwork
