import React from 'react'
import { Activity, Cloud, Sparkles } from 'lucide-react'

function ProjectArtwork({ project }) {
  if (project.kind === 'finance') {
    return (
      <div className="project-art project-cover cover-finance">
        <div className="cover-glow glow-peach" />
        <svg className="cover-mountains" viewBox="0 0 420 180" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,180 L0,115 L95,55 L180,108 L295,38 L420,102 L420,180 Z" fill="#46294b" opacity="0.55" />
          <path d="M0,180 L0,138 L130,96 L245,134 L360,82 L420,118 L420,180 Z" fill="#231433" opacity="0.88" />
        </svg>
        <div className="cover-orbit orbit-a" />
        <div className="cover-orbit orbit-b" />
        <div className="cover-symbol finance-symbol">₹</div>
        <div className="cover-bars" aria-hidden="true">
          <i style={{ height: '34%' }} />
          <i style={{ height: '58%' }} />
          <i style={{ height: '42%' }} />
          <i style={{ height: '78%' }} />
          <i style={{ height: '62%' }} />
          <i style={{ height: '94%' }} />
        </div>
        <div className="cover-index">KK—001</div>
        <div className="cover-caption">
          <span>
            <Sparkles size={11} /> 01 / PERSONAL FINANCE
          </span>
          <b>
            Make money
            <br />
            make sense.
          </b>
          <small>KHARCHAKLICK · PRODUCT SYSTEM</small>
        </div>
      </div>
    )
  }

  if (project.kind === 'sentinel') {
    return (
      <div className="project-art project-cover cover-sentinel">
        <div className="cover-glow glow-violet" />
        <div className="cover-gridlines" aria-hidden="true" />
        <div className="signal-rings" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="signal-core" aria-hidden="true">
          <Activity size={32} />
        </div>
        <div className="cover-index">SN—002</div>
        <div className="cover-caption">
          <span>02 / API OBSERVABILITY</span>
          <b>
            Know when
            <br />
            systems drift.
          </b>
          <small>SENTINEL API · MONITORING PLATFORM</small>
        </div>
      </div>
    )
  }

  return (
    <div className="project-art project-cover cover-cloud">
      <div className="cover-glow glow-amber" />
      <svg className="cover-mountains" viewBox="0 0 420 180" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,180 L0,124 L110,64 L220,118 L325,48 L420,96 L420,180 Z" fill="#3a284e" opacity="0.5" />
        <path d="M0,180 L0,145 L155,102 L265,138 L375,92 L420,118 L420,180 Z" fill="#1b1430" opacity="0.86" />
      </svg>
      <div className="vault-stack" aria-hidden="true">
        <i />
        <i />
        <i />
        <b>
          <Cloud size={36} />
        </b>
      </div>
      <div className="cover-index">CV—003</div>
      <div className="cover-caption">
        <span>03 / DOCUMENT MANAGEMENT</span>
        <b>
          Files, from
          <br />
          API to cloud.
        </b>
        <small>CLOUDVAULT2 · FULL-STACK BUILD</small>
      </div>
    </div>
  )
}

export default ProjectArtwork
