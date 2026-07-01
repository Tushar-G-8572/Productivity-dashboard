import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router-dom";
import ThemeContext from './context/ThemeContext.jsx';
import LiveDateTimeContext from './context/LiveDateTimeContext.jsx';
import { registerSW } from 'virtual:pwa-register';


registerSW({
  immediate:true,
})

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ThemeContext>
      <LiveDateTimeContext>
        <App />
      </LiveDateTimeContext>
    </ThemeContext>
  </BrowserRouter>
  
)
