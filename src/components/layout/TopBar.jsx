export default function TopBar({ title, user }) {
  const initial = (user?.full_name || 'U').trim().charAt(0).toUpperCase()

  return (
    <header className="topbar">
      <span className="topbar__title">{title}</span>
      <span
        className="topbar__profile"
        role="img"
        aria-label={user?.full_name ? `Signed in as ${user.full_name}` : 'Signed-in user'}
        title={[user?.full_name, user?.email].filter(Boolean).join(' · ')}
      >
        {initial}
      </span>
    </header>
  )
}