import React from 'react'

import { SeedButton } from './SeedButton'
import { Analytics } from './Analytics'
import { FormSubmissions } from './FormSubmissions'
import './index.scss'

const baseClass = 'before-dashboard'

const BeforeDashboard: React.FC = () => {
  return (
    <div className={baseClass}>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <SeedButton />
      </div>
      <Analytics />
      <FormSubmissions />
    </div>
  )
}

export default BeforeDashboard
