import { useState } from 'react'
import Login from './Login.jsx'
import Dashboard from './Dashboard.jsx'

export default function App() {
  const [session, setSession] = useState(() => JSON.parse(sessionStorage.getItem('session')))

  function login(s) {
    sessionStorage.setItem('session', JSON.stringify(s))
    setSession(s)
  }
  function logout() {
    sessionStorage.removeItem('session')
    setSession(null)
  }

  return session ? <Dashboard session={session} onLogout={logout} /> : <Login onLogin={login} />
}
