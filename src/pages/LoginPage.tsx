import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/admin'

export default function LoginPage() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const data = await login(username, password)
      if (data.user.role === 'ADMIN') {
        navigate('/admin/mentors')
      }else if (data.user.role === 'MENTOR') {
        navigate('/mentor/profile') 
      } else if (data.user.role === 'MENTEE') {
        navigate('/mentee/dashboard') 
      } else {
        navigate('/login')
      }
    } catch {
      setError('Invalid username or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_0.9fr]">
      <section className="rounded-[28px] border border-black/10 bg-white/70 p-8 shadow-[0_20px_50px_-40px_rgba(0,0,0,0.6)]">
       
        <h2 className="mt-6 font-display text-3xl">Sign in to Mentor Hub</h2>
    

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-medium text-black/70">Username</span>
            <input
              type="text"
              placeholder="admin or mentee123"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-black/70">Password</span>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
            />
          </label>

          

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-[#1c1b16] px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#f6efe1] transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? 'Signing in...' : 'Log in'}
          </button>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}
        </form>
      </section>

    </div>
  )
}