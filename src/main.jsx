import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <div className='bob-yellow'> </div>
      <div className='bob-blue'>
     </div>
    <App />
  </StrictMode>
)
