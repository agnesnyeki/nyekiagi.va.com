import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { JamieProvider } from './context/JamieContext'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <JamieProvider>
        <App />
      </JamieProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
