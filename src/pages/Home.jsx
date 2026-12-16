import Sidebar from '../components/layout/Sidebar.jsx'
import TopBar from '../components/layout/TopBar.jsx'
import { useSession } from '../session/useSession.js'

export default function HomePage({ onNavigate }) {
  const { user, logout } = useSession()

  function handleLogout() {
    logout()
    onNavigate('/login', true)
  }

  return (
    <div className="home-layout">
      <Sidebar user={user} onLogout={handleLogout} onNavigate={onNavigate} />
      <div className="workspace">
        <TopBar title="Home" user={user} />
        <main className="home-content">
          <div className="home-heading">
            <p className="eyebrow">Workspace</p>
            <h1>Welcome to RENAL AI</h1>
            <p>Your secure care coordination workspace.</p>
          </div>
          <div className="home-grid">
            <section className="surface-card welcome-card" id="home">
              <div>
                <h2>You’re signed in</h2>
                <p className="welcome-card__message">
                  Your session has been checked with the server. You can safely continue
                  to your workspace.
                </p>
              </div>
              <span className="welcome-card__tag">Account verified</span>
            </section>
            <section className="surface-card account-card" aria-labelledby="account-title">
              <h2 id="account-title">Signed-in account</h2>
              <div className="account-card__row">
                <span className="account-card__label">Name</span>
                <span className="account-card__value">{user?.full_name || '—'}</span>
              </div>
              <div className="account-card__row">
                <span className="account-card__label">Email</span>
                <span className="account-card__value">{user?.email || '—'}</span>
              </div>
              <div className="account-card__row">
                <span className="account-card__label">Access</span>
                <span className="role-badge">{user?.is_admin ? 'Administrator' : 'User'}</span>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}