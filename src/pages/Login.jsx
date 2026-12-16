import LoginForm from '../components/login/LoginForm.jsx'

export default function LoginPage({ onNavigate }) {
  return (
    <main className="login-layout">
      <section className="login-intro" aria-label="RENAL AI introduction">
        <div className="brand-lockup">
          <span className="brand-mark" aria-hidden="true">R</span>
          <span>RENAL AI</span>
        </div>
        <div className="login-intro__copy">
          <p className="eyebrow">Care coordination</p>
          <h1>A calmer way to manage care.</h1>
          <p>Sign in to continue to your RENAL AI workspace.</p>
        </div>
        <footer className="login-intro__footer">Secure access for your care team</footer>
      </section>
      <section className="login-panel" aria-labelledby="login-title">
        <LoginForm onSuccess={() => onNavigate('/home')} />
      </section>
    </main>
  )
}