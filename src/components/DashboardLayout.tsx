import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { logout } from '../api/admin'

const navItems = [
  { to: '/admin/mentors', label: 'Mentors' },
  { to: '/admin/mentors/create', label: 'Create Mentor' },
  { to: '/admin/mentees', label: 'Mentees' },
  { to: '/admin/mentees/create', label: 'Create Mentee' },
  { to: '/admin/mentees/upload', label: 'Upload Mentees' },
  { to: '/admin/credentials', label: 'Print Credentials' },
]

export default function DashboardLayout() {
  const navigate = useNavigate()
  const [loggingOut, setLoggingOut] = useState(false)

  const handleLogout = async () => {
    if (loggingOut) return
    setLoggingOut(true)

    try {
      await logout()
    } finally {
      setLoggingOut(false)
      navigate('/login')
    }
  }

  return (
    <div className="flex min-h-screen bg-[#f4f4f4] text-[#1c1b16]">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-black/10 p-6">
        <h1 className="text-xl font-bold mb-6">Admin Panel</h1>

        <nav className="flex flex-col gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm transition ${
                  isActive
                    ? 'bg-black text-white'
                    : 'text-black/70 hover:bg-black/10'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        
        {/* Topbar */}
        <header className="bg-white border-b border-black/10 px-6 py-4 flex justify-between">
          <h2 className="font-semibold">Dashboard</h2>
          <button
            className="text-sm text-black/60 hover:text-black disabled:cursor-not-allowed disabled:opacity-60"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            {loggingOut ? 'Logging out...' : 'Logout'}
          </button>
        </header>

        {/* Page Content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
