const defaultItems = [{ label: 'Home', href: '/home', icon: '⌂' }]

export default function Sidebar({
  user,
  onLogout,
  onNavigate,
  activePath = '/home',
  items = defaultItems,
}) {
  return (
    <aside className="sidebar">
      <div className="brand-lockup">
        <span className="brand-mark" aria-hidden="true">R</span>
        <span>RENAL AI</span>
      </div>

      <p className="sidebar__label">Workspace</p>
      <nav className="sidebar__nav" aria-label="Main navigation">
        {items.map((item) => (
          <a
            key={item.href}
            className={`sidebar__link${activePath === item.href ? ' sidebar__link--active' : ''}`}
            href={item.href}
            aria-current={activePath === item.href ? 'page' : undefined}
            onClick={(event) => {
              if (onNavigate) {
                event.preventDefault()
                onNavigate(item.href)
              }
            }}
          >
            <span className="sidebar__icon" aria-hidden="true">{item.icon || '•'}</span>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="sidebar__bottom">
        <div className="sidebar__user">
          <span className="avatar" aria-hidden="true">
            {(user?.full_name || 'U').trim().charAt(0).toUpperCase()}
          </span>
          <div className="sidebar__user-copy">
            <strong>{user?.full_name || 'RENAL AI user'}</strong>
            <span>{user?.email || user?.user_id || 'Authenticated account'}</span>
          </div>
        </div>
        <button className="sidebar__link sidebar__logout" type="button" onClick={onLogout}>
          <span className="sidebar__icon" aria-hidden="true">↪</span>
          Sign out
        </button>
      </div>
    </aside>
  )
}