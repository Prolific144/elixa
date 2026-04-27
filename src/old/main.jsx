import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ElixaProfile from './elixa_profile.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ElixaProfile />
  </StrictMode>,
)