import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// il CSS di Bootstrap si importa una sola volta: è globale
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
