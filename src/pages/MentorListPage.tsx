import { useEffect, useState } from 'react'
import { fetchMentors } from '../api/admin'
import type { MentorListItem } from '../types/api'

export default function MentorListPage() {
  const [mentors, setMentors] = useState<MentorListItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchMentors()
        setMentors(data)
      } catch {
        setError('Unable to load mentors')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  return (
    <section className="rounded-[28px] border border-black/10 bg-white/70 p-8 shadow-[0_18px_45px_-40px_rgba(0,0,0,0.6)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-black/60">
            Mentors
          </p>
          <h2 className="font-display text-2xl">Mentor directory</h2>
          <p className="mt-2 text-sm text-black/70">
            Track all mentor accounts created by admins.
          </p>
        </div>
        <div className="rounded-full border border-black/10 bg-[#f6efe1] px-4 py-2 text-xs uppercase tracking-[0.25em]">
          {mentors.length} mentors
        </div>
      </div>

      {loading ? (
        <p className="mt-6 text-sm text-black/60">Loading mentors...</p>
      ) : error ? (
        <p className="mt-6 text-sm text-red-600">{error}</p>
      ) : (
        <div className="mt-6 overflow-hidden rounded-2xl border border-black/10 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#f6efe1] text-xs uppercase tracking-[0.2em] text-black/60">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Username</th>
                <th className="px-4 py-3">Skills</th>
                <th className="px-4 py-3">Availability</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {mentors.map((mentor) => (
                <tr key={mentor.id} className="text-black/80">
                  <td className="px-4 py-3 font-medium text-black">
                    {mentor.name ?? '—'}
                  </td>
                  <td className="px-4 py-3 font-medium text-black">
                    {mentor.username}
                  </td>
                  <td className="px-4 py-3">{mentor.skills ?? '—'}</td>
                  <td className="px-4 py-3">{mentor.availability ?? '—'}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${
                        mentor.status === 'ACTIVE'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {mentor.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {new Date(mentor.createdAt).toLocaleDateString()}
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
