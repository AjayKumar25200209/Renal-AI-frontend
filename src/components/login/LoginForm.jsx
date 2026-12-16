import { useState } from 'react'
import { useSession } from '../../session/useSession.js'

export default function LoginForm({ onSuccess }) {
  const { login } = useSession()
  const [emailOrPhone, setEmailOrPhone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)
    try {
      await login({ emailOrPhone, password })
      onSuccess()
    } catch (loginError) {
      setError(loginError.message || 'Unable to sign in. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="login-form-card">
      <p className="eyebrow">Welcome back</p>
      <h2 id="login-title">Sign in to your account</h2>
      <p className="login-form-card__description">
        Enter your email or phone number and password to continue.
      </p>
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="email-or-phone">Email or phone number</label>
          <input
            id="email-or-phone"
            name="email_or_phone"
            type="text"
            autoComplete="username"
            placeholder="you@example.com"
            value={emailOrPhone}
            onChange={(event) => setEmailOrPhone(event.target.value)}
            minLength={3}
            maxLength={255}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            maxLength={128}
            required
          />
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button--primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
      <p className="login-form__note">Your session is protected with secure token validation.</p>
    </div>
  )
}