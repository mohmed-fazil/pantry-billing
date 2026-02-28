import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BillingProvider } from './store/BillingContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BillingProvider>
      <App />
    </BillingProvider>
  </React.StrictMode>,
)
