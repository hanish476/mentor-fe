
import { useEffect, useMemo, useState } from 'react'
import { fetchMentorsForSelection } from '../../api/mentee'
import type { MentorListItem } from '../../types/api'

export default function MentorsListPage() {
  const [mentors, setMentors] = useState<MentorListItem[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const data = await fetchMentorsForSelection()
        setMentors(data)
      } catch {
        setError('Unable to load mentors.')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return mentors
    return mentors.filter((mentor) => {
      const haystack = [
        mentor.name,
        mentor.username,
        mentor.skills,
        mentor.interests,
        mentor.experience,
        mentor.availability,
        mentor.status,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return haystack.includes(term)
    })
  }, [mentors, search])

  return (
    <section className="rounded-[28px] border border-black/10 bg-white/70 p-8 shadow-[0_18px_45px_-40px_rgba(0,0,0,0.6)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-black/60">
            Mentors
          </p>
          <h2 className="font-display text-2xl">Available mentors</h2>
          <p className="mt-2 text-sm text-black/70">
            Browse all mentors and pick the best fit on the selection page.
          </p>
        </div>
        <div className="rounded-full border border-black/10 bg-[#f6efe1] px-4 py-2 text-xs uppercase tracking-[0.25em]">
          {filtered.length} mentors
        </div>
      </div>

      <div className="mt-6">
        <label className="block">
          <span className="text-xs uppercase tracking-[0.2em] text-black/50">
            Search
          </span>
          <input
            type="text"
            placeholder="Search by name, skills, interests"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
          />
        </label>
      </div>

      {loading ? (
        <p className="mt-6 text-sm text-black/60">Loading mentors...</p>
      ) : error ? (
        <p className="mt-6 text-sm text-red-600">{error}</p>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((mentor) => (
            <article
              key={mentor.id}
              className="rounded-[24px] border border-black/10 bg-white px-5 py-5 shadow-[0_12px_30px_-26px_rgba(0,0,0,0.5)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                    Mentor
                  </p>
                  <h3 className="mt-2 text-lg font-semibold">
                    {mentor.name?.trim() || mentor.username}
                  </h3>
                  <p className="mt-1 text-xs text-black/60">{mentor.username}</p>
                </div>
                <span className="rounded-full border border-black/10 bg-[#f6efe1] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-black/60">
                  {mentor.status}
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm text-black/70">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                    Skills
                  </p>
                  <p className="mt-1">{mentor.skills || '—'}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                    Interests
                  </p>
                  <p className="mt-1">{mentor.interests || '—'}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                      Experience
                    </p>
                    <p className="mt-1">{mentor.experience || '—'}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                      Availability
                    </p>
                    <p className="mt-1">{mentor.availability || '—'}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
