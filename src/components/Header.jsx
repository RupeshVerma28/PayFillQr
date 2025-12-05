import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/generate', label: 'Generate' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-30 w-full bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-semibold text-brand"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand/10 text-brand-dark font-bold">
            QR
          </span>
          <span>Pay Fill QR</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium ${
                  isActive ? 'text-brand' : 'text-slate-600 hover:text-brand'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/generate" className="btn-primary text-sm">
          Create QR
        </Link>
      </div>
    </header>
  )
}

