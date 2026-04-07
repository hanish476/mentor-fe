import { useState, type FormEvent } from 'react'
import { createMentee } from '../api/admin'

export default function MenteeCreatePage() {
  const [admissionNo, setAdmissionNo] = useState('')
  const [name, setName] = useState('')
  const [className, setClassName] = useState('')
  const [result, setResult] = useState<{
    admissionNo: string
    name: string
    class: string
    username: string
    password: string
  } | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setResult(null)

    if (!admissionNo.trim() || !name.trim() || !className.trim()) {
      setError('Admission number, name, and class are required.')
      return
    }

    setLoading(true)
    try {
      const data = await createMentee({
        admissionNo: admissionNo.trim(),
        name: name.trim(),
        class: className.trim(),
      })
      setResult(data)
      setAdmissionNo('')
      setName('')
      setClassName('')
    } catch {
      setError('Unable to create mentee. Check the details or login.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="grid gap-8 md:grid-cols-[1fr_0.9fr]">
      <div className="rounded-[28px] border border-black/10 bg-white/70 p-8 shadow-[0_20px_50px_-40px_rgba(0,0,0,0.6)]">
        <p className="text-xs uppercase tracking-[0.3em] text-black/60">
          Create Mentee
        </p>
        <h2 className="mt-2 font-display text-2xl">Add a single mentee</h2>
        <p className="mt-2 text-sm text-black/70">
          Provide admission number, name, and class. The system will generate
          username and password.
        </p>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-medium text-black/70">
              Admission number
            </span>
            <input
              type="text"
              placeholder="ADM-001"
              value={admissionNo}
              onChange={(event) => setAdmissionNo(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-black/70">Name</span>
            <input
              type="text"
              placeholder="Student name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-black/70">Class</span>
            <input
              type="text"
              placeholder="10-A"
              value={className}
              onChange={(event) => setClassName(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-[#1c1b16] px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#f6efe1] transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? 'Creating...' : 'Create mentee'}
          </button>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}
        </form>
      </div>

      <div className="rounded-[28px] border border-black/10 bg-[#f6efe1] p-8">
        <h3 className="font-display text-xl">Generated credentials</h3>
        <p className="mt-2 text-sm text-black/70">
          Share these details securely with the mentee.
        </p>
        <div className="mt-6 space-y-3 rounded-2xl border border-black/10 bg-white px-4 py-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-black/60">Username</span>
            <span className="font-medium">{result?.username ?? '—'}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-black/60">Password</span>
            <span className="font-medium">{result?.password ?? '—'}</span>
          </div>
        </div>
        <div className="mt-4 text-xs text-black/50">
          Admission number: {result?.admissionNo ?? '—'}
        </div>
      </div>
    </section>
  )
}
