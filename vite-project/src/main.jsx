import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>, //it's basically like a debugger
)

//<StrictMode> is safety rails, that will inform you if theres anything that is not being implemented properly. it's a wrapper around your whole information