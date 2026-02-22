import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Kamal from './kamal.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Kamal />
  </StrictMode>,
)
