import { useCallback, useEffect, useMemo, useState } from 'react'
import { loginRequest, validateRequest } from '../services/authApi.js'
import { SessionContext } from './sessionContext.js'

const TOKEN_KEY = 'renal-ai.access-token'

function readToken() {
  try { return window.localStorage.getItem(TOKEN_KEY) } catch { return null }
}

function saveToken(token) {
  try {
    window.localStorage.setItem(TOKEN_KEY, token)
  } catch {
    throw new Error('Your browser could not save the login session. Enable local storage and try again.')
  }
}

function clearToken() {
  try { window.localStorage.removeItem(TOKEN_KEY) } catch { /* In-memory logout still works. */ }
}

export function SessionProvider({ children }) {
  const [status, setStatus] = useState(() => readToken() ? 'checking' : 'anonymous')
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')

  const validateStoredSession = useCallback(async () => {
    const token = readToken()
    if (!token) {
      setUser(null)
      setError('')
      setStatus('anonymous')
      return false
    }

    setStatus('checking')
    setError('')
    try {
      const session = await validateRequest(token)
      if (!session.is_valid) {
        clearToken()
        setUser(null)
        setStatus('anonymous')
        return false
      }
      setUser(session)
      setStatus('authenticated')
      return true
    } catch (validationError) {
      if (validationError.status === 401) {
        clearToken()
        setUser(null)
        setStatus('anonymous')
      } else {
        setError(validationError.message)
        setStatus('error')
      }
      return false
    }
  }, [])

  useEffect(() => {
    if (readToken()) void Promise.resolve().then(validateStoredSession)
  }, [validateStoredSession])

  const login = useCallback(async (credentials) => {
    const result = await loginRequest(credentials)
    if (!result.access_token) throw new Error('The server did not return an access token.')

    saveToken(result.access_token)
    setStatus('checking')
    setError('')
    try {
      const session = await validateRequest(result.access_token)
      if (!session.is_valid) throw new Error('The server could not validate the new login session.')
      setUser(session)
      setStatus('authenticated')
      return session
    } catch (loginError) {
      clearToken()
      setUser(null)
      setStatus('anonymous')
      throw loginError
    }
  }, [])

  const logout = useCallback(() => {
    clearToken()
    setUser(null)
    setError('')
    setStatus('anonymous')
  }, [])

  const value = useMemo(() => ({
    status, user, error, login, logout, revalidate: validateStoredSession,
  }), [status, user, error, login, logout, validateStoredSession])

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}