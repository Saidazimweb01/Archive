import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './Components/App/App.jsx'
import AtomicProvider from './Context/AtomicProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AtomicProvider>
      <App />
    </AtomicProvider>
  </StrictMode>,
)
