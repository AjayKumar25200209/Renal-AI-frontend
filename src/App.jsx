
import { useCallback, useEffect, useSyncExternalStore } from 'react'
import HomePage from './pages/Home.jsx'
import LoginPage from './pages/Login.jsx'
import { SessionProvider } from './session/SessionContext.jsx'
import { useSession } from './session/useSession.js'
import './App.css'

function currentPath() {
  return window.location.pathname.replace(/\/+$/, '') || '/'
}

function subscribeToPath(callback) {
  window.addEventListener('popstate', callback)
  window.addEventListener('app:navigate', callback)
  return () => {
    window.removeEventListener('popstate', callback)
    window.removeEventListener('app:navigate', callback)
  }
}

function navigateTo(destination, replace = false) {
  if (replace) window.history.replaceState({}, '', destination)
  else window.history.pushState({}, '', destination)
  window.dispatchEvent(new Event('app:navigate'))
}

function AppRoutes() {
  const path = useSyncExternalStore(subscribeToPath, currentPath, () => '/')
  const { status, error, revalidate } = useSession()

  const navigate = useCallback((destination, replace = false) => {
    navigateTo(destination, replace)
  }, [])

  useEffect(() => {
    if (status === 'authenticated' && (path === '/' || path === '/login')) {
      navigateTo('/home', true)
    } else if (status === 'anonymous' && path === '/home') {
      navigateTo('/login', true)
    }
  }, [path, status])

  if (status === 'checking') {
    return <div className="app-loading">Checking your session…</div>
  }

  if (status === 'error') {
    return (
      <main className="session-error">
        <div className="session-error__card">
          <div className="brand-mark" aria-hidden="true">R</div>
          <h1>Couldn’t verify your session</h1>
          <p>{error}</p>
          <button className="button button--primary" onClick={revalidate}>Try again</button>
        </div>
      </main>
    )
  }

  if (status === 'authenticated') return <HomePage onNavigate={navigate} />
  return <LoginPage onNavigate={navigate} />
}

export default function App() {
  return (
    <SessionProvider>
      <AppRoutes />
    </SessionProvider>
  )
}
