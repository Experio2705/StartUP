import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import '../index.css'
import PrivacyPage from '../pages/PrivacyPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <PrivacyPage />
    </MotionConfig>
  </StrictMode>,
)
