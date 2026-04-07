import { NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { to: '/login', label: 'Login' },
  { to: '/admin/mentors', label: 'Mentors' },
  { to: '/admin/mentors/create', label: 'Create Mentor' },
  { to: '/admin/mentees', label: 'Mentees' },
  { to: '/admin/mentees/upload', label: 'Upload Mentees' },
]

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-[#f1ead7] text-[#1c1b16]">
      <header className="border-b border-black/10 bg-white/70 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-black/60">
              Mentor Hub
            </p>
            <h1 className="font-display text-xl">Admin Console</h1>
          </div>
          <nav className="flex flex-wrap gap-3 text-sm">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full border px-3 py-1 transition ${
                    isActive
                      ? 'border-black bg-black text-[#f6efe1]'
                      : 'border-black/10 bg-white/70 text-black/70 hover:border-black/30'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  )
}