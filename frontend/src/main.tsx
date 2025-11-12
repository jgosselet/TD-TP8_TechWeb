import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css' // Assurez-vous d'avoir ce fichier [cite: 271]
import { AuthProvider } from './context/AuthContext.tsx' // <-- IMPORTEZ

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider> {/* <-- ENVELOPPEZ L'APP */}
      <App />
    </AuthProvider>
  </React.StrictMode>,
)