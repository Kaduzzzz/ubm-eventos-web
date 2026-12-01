import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router' // NOVO: o provedor de rotas
import { SessaoProvider } from './contexto/SessaoContext' // NOVO (Aula 12)
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      {/* NOVO (Aula 12): a sessão envolve o App inteiro */}
      <SessaoProvider>
        <App />
      </SessaoProvider>
    </BrowserRouter>
  </StrictMode>,
)
