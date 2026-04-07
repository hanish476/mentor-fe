import { useState, type FormEvent } from 'react'
import { createMentor } from '../api/admin'

export default function MentorCreatePage() {
  const [username, setUsername] = useState('')
  const [result, setResult] = useState<
    | { username: string; password: string }
    | null
  >(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setResult(null)
    setLoading(true)

    try {
      const data = await createMentor(username)
      setResult({ username: data.username, password: data.password })
      setUsername('')
    } catch {
      setError('Unable to create mentor. Check the username or login.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="grid gap-8 md:grid-cols-[1fr_0.9fr]">
      <div className="rounded-[28px] border border-black/10 bg-white/70 p-8 shadow-[0_20px_50px_-40px_rgba(0,0,0,0.6)]">
        <p className="text-xs uppercase tracking-[0.3em] text-black/60">
          Create Mentor
        </p>
        <h2 className="mt-2 font-display text-2xl">Provision a mentor</h2>
        <p className="mt-2 text-sm text-black/70">
          Provide the username only. The backend will generate the password.
        </p>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-medium text-black/70">Username</span>
            <input
              type="text"
              placeholder="mentor.john"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-[#1c1b16] px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#f6efe1] transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? 'Generating...' : 'Generate account'}
          </button>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}
        </form>
      </div>

      <div className="rounded-[28px] border border-black/10 bg-[#f6efe1] p-8">
        <h3 className="font-display text-xl">Generated credentials</h3>
        <p className="mt-2 text-sm text-black/70">
          This area will display the generated password once the account is
          created.
        </p>
        <div className="mt-6 space-y-3 rounded-2xl border border-black/10 bg-white px-4 py-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-black/60">Username</span>
            <span className="font-medium">
              {result?.username ?? '—'}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-black/60">Password</span>
            <span className="font-medium">
              {result?.password ?? '—'}
            </span>
          </div>
        </div>
        <p className="mt-4 text-xs text-black/50">
          Share this password securely with the mentor.
        </p>
      </div>
    </section>
  )
}