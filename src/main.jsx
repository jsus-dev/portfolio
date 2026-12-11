import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HeroUIProvider } from '@heroui/react'
import { MotionConfig } from 'motion/react'
import App from './App.jsx'
import './style.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HeroUIProvider>
      {/* Respeta la opción "reducir movimiento" del sistema del visitante */}
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </HeroUIProvider>
  </StrictMode>,
)
