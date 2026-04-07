import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchMentees } from '../api/admin'
import type { MenteeListItem } from '../types/api'

export default function MenteeListPage() {
  const [mentees, setMentees] = useState<MenteeListItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [classFilter, setClassFilter] = useState('')
  const [appliedFilters, setAppliedFilters] = useState<{
    search?: string
    className?: string
  }>({})

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const data = await fetchMentees(appliedFilters)
        setMentees(data)
      } catch {
        setError('Unable to load mentees')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [appliedFilters])

  const handleApply = () => {
    setAppliedFilters({
      search: search.trim() || undefined,
      className: classFilter.trim() || undefined,
    })
  }

  const handleClear = () => {
    setSearch('')
    setClassFilter('')
    setAppliedFilters({})
  }

  return (
    <section className="rounded-[28px] border border-black/10 bg-white/70 p-8 shadow-[0_18px_45px_-40px_rgba(0,0,0,0.6)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-black/60">
            Mentees
          </p>
          <h2 className="font-display text-2xl">Mentee directory</h2>
          <p className="mt-2 text-sm text-black/70">
            Review mentee accounts uploaded by admins.
          </p>
        </div>
        <div className="rounded-full border border-black/10 bg-[#f6efe1] px-4 py-2 text-xs uppercase tracking-[0.25em]">
          {mentees.length} mentees
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-[1.2fr_1fr_auto_auto]">
        <label className="block">
          <span className="text-xs uppercase tracking-[0.2em] text-black/50">
            Search
          </span>
          <input
            type="text"
            placeholder="Search by admission, name, class, username"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
          />
        </label>

        <label className="block">
          <span className="text-xs uppercase tracking-[0.2em] text-black/50">
            Class
          </span>
          <input
            type="text"
            placeholder="10-A"
            value={classFilter}
            onChange={(event) => setClassFilter(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
          />
        </label>

        <button
          type="button"
          onClick={handleApply}
          className="h-[52px] self-end rounded-2xl bg-[#1c1b16] px-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6efe1] transition hover:bg-black"
        >
          Apply
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="h-[52px] self-end rounded-2xl border border-black/10 bg-white px-4 text-xs font-semibold uppercase tracking-[0.2em] text-black/70 transition hover:border-black/30"
        >
          Clear
        </button>
      </div>

      {loading ? (
        <p className="mt-6 text-sm text-black/60">Loading mentees...</p>
      ) : error ? (
        <p className="mt-6 text-sm text-red-600">{error}</p>
      ) : (
        <div className="mt-6 overflow-hidden rounded-2xl border border-black/10 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#f6efe1] text-xs uppercase tracking-[0.2em] text-black/60">
              <tr>
                <th className="px-4 py-3">Admission No</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Class</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {mentees.map((mentee) => (
                <tr key={mentee.id} className="text-black/80">
                  <td className="px-4 py-3 font-medium text-black">
                    {mentee.admissionNo}
                  </td>
                  <td className="px-4 py-3">{mentee.name}</td>
                  <td className="px-4 py-3">{mentee.class}</td>
                  <td className="px-4 py-3">
                    <Link
                      to={`/admin/mentees/${mentee.id}/edit`}
                      className="rounded-full border border-black/10 px-3 py-1 text-xs text-black/70 hover:border-black/30"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
