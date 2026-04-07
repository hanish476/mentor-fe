import { useEffect, useMemo, useState } from 'react'
import { fetchMentorMentees } from '../../api/mentor'
import type { MentorMentee } from '../../types/api'

export default function MentorMenteesPage() {
  const [mentees, setMentees] = useState<MentorMentee[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const data = await fetchMentorMentees()
        setMentees(data)
      } catch {
        setError('Unable to load accepted mentees.')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return mentees
    return mentees.filter((mentee) => {
      const haystack = [
        mentee.name,
        mentee.admissionNo,
        mentee.class,
        mentee.username,
        mentee.interests,
        mentee.goals,
        mentee.skills,
        mentee.status,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return haystack.includes(term)
    })
  }, [mentees, search])

  return (
    <section className="rounded-[28px] border border-black/10 bg-white/70 p-8 shadow-[0_18px_45px_-40px_rgba(0,0,0,0.6)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-black/60">
            Accepted
          </p>
          <h2 className="font-display text-2xl">Your mentees</h2>
          <p className="mt-2 text-sm text-black/70">
            Mentees who have been accepted by you.
          </p>
        </div>
        <div className="rounded-full border border-black/10 bg-[#f6efe1] px-4 py-2 text-xs uppercase tracking-[0.25em]">
          {filtered.length} mentees
        </div>
      </div>

      <div className="mt-6">
        <label className="block">
          <span className="text-xs uppercase tracking-[0.2em] text-black/50">
            Search
          </span>
          <input
            type="text"
            placeholder="Search by name, class, skills"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
          />
        </label>
      </div>

      {loading ? (
        <p className="mt-6 text-sm text-black/60">Loading mentees...</p>
      ) : error ? (
        <p className="mt-6 text-sm text-red-600">{error}</p>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((mentee) => (
            <article
              key={mentee.id}
              className="rounded-[24px] border border-black/10 bg-white px-5 py-5 shadow-[0_12px_30px_-26px_rgba(0,0,0,0.5)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                    Mentee
                  </p>
                  <h3 className="mt-2 text-lg font-semibold">{mentee.name}</h3>
                  <p className="mt-1 text-xs text-black/60">{mentee.username}</p>
                </div>
                <span className="rounded-full border border-black/10 bg-[#f6efe1] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-black/60">
                  {mentee.status}
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm text-black/70">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                      Admission
                    </p>
                    <p className="mt-1">{mentee.admissionNo}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                      Class
                    </p>
                    <p className="mt-1">{mentee.class}</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                    Interests
                  </p>
                  <p className="mt-1">{mentee.interests || '—'}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                    Goals
                  </p>
                  <p className="mt-1">{mentee.goals || '—'}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                    Skills
                  </p>
                  <p className="mt-1">{mentee.skills || '—'}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
