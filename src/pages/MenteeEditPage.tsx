import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchMentee, updateMentee } from '../api/admin'
import type { MenteeDetail } from '../types/api'

export default function MenteeEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [mentee, setMentee] = useState<MenteeDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      if (!id) return
      try {
        const data = await fetchMentee(id)
        setMentee(data)
      } catch {
        setError('Unable to load mentee')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [id])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!mentee || !id) return
    setSaving(true)
    setError('')

    try {
      const updated = await updateMentee(id, {
        admissionNo: mentee.admissionNo,
        name: mentee.name,
        class: mentee.class,
      })
      setMentee(updated)
      navigate('/admin/mentees')
    } catch {
      setError('Unable to save changes')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <p className="text-sm text-black/60">Loading mentee...</p>
  }

  if (!mentee) {
    return <p className="text-sm text-red-600">{error || 'Not found'}</p>
  }

  return (
    <section className="grid gap-8 md:grid-cols-[1fr_0.9fr]">
      <div className="rounded-[28px] border border-black/10 bg-white/70 p-8 shadow-[0_20px_50px_-40px_rgba(0,0,0,0.6)]">
        <p className="text-xs uppercase tracking-[0.3em] text-black/60">
          Edit Mentee
        </p>
        <h2 className="mt-2 font-display text-2xl">Update mentee details</h2>
        <p className="mt-2 text-sm text-black/70">
          Adjust name, class, or admission number as needed.
        </p>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-medium text-black/70">
              Admission number
            </span>
            <input
              type="text"
              value={mentee.admissionNo}
              onChange={(event) =>
                setMentee({ ...mentee, admissionNo: event.target.value })
              }
              className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-black/70">Name</span>
            <input
              type="text"
              value={mentee.name}
              onChange={(event) =>
                setMentee({ ...mentee, name: event.target.value })
              }
              className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-black/70">Class</span>
            <input
              type="text"
              value={mentee.class}
              onChange={(event) =>
                setMentee({ ...mentee, class: event.target.value })
              }
              className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
            />
          </label>

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-2xl bg-[#1c1b16] px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#f6efe1] transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-70"
          >
            {saving ? 'Saving...' : 'Save changes'}
          </button>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}
        </form>
      </div>

      <div className="rounded-[28px] border border-black/10 bg-[#f6efe1] p-8">
        <h3 className="font-display text-xl">Account summary</h3>
        <div className="mt-6 space-y-3 rounded-2xl border border-black/10 bg-white px-4 py-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-black/60">Username</span>
            <span className="font-medium">{mentee.username}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-black/60">Role</span>
            <span className="font-medium">MENTEE</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-black/60">Status</span>
            <span className="font-medium">{mentee.status ?? 'ACTIVE'}</span>
          </div>
        </div>
        <p className="mt-4 text-xs text-black/50">
          Resetting passwords is handled by the admin team.
        </p>
      </div>
    </section>
  )
}