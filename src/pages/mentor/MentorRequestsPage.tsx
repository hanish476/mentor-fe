import { useEffect, useState } from 'react'
import { decideMentorRequest, fetchMentorRequests } from '../../api/mentor'
import type { MentorRequest } from '../../types/api'

export default function MentorRequestsPage() {
  const [requests, setRequests] = useState<MentorRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [savingId, setSavingId] = useState<number | null>(null)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const data = await fetchMentorRequests()
        setRequests(data)
      } catch {
        setError('Unable to load requests.')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  const handleDecision = async (id: number, status: 'ACCEPTED' | 'REJECTED') => {
    if (savingId) return
    setSavingId(id)
    setError('')
    try {
      const updated = await decideMentorRequest(id, status)
      setRequests((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...updated } : item)),
      )
    } catch {
      setError('Unable to update request.')
    } finally {
      setSavingId(null)
    }
  }

  return (
    <section className="rounded-[28px] border border-black/10 bg-white/70 p-8 shadow-[0_18px_45px_-40px_rgba(0,0,0,0.6)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-black/60">
            Requests
          </p>
          <h2 className="font-display text-2xl">Mentee requests</h2>
          <p className="mt-2 text-sm text-black/70">
            Review mentees who selected you and respond.
          </p>
        </div>
        <div className="rounded-full border border-black/10 bg-[#f6efe1] px-4 py-2 text-xs uppercase tracking-[0.25em]">
          {requests.length} requests
        </div>
      </div>

      {loading ? (
        <p className="mt-6 text-sm text-black/60">Loading requests...</p>
      ) : error ? (
        <p className="mt-6 text-sm text-red-600">{error}</p>
      ) : requests.length === 0 ? (
        <p className="mt-6 text-sm text-black/60">No requests yet.</p>
      ) : (
        <div className="mt-6 space-y-4">
          {requests.map((request) => {
            const decided = request.status !== 'PENDING'
            return (
              <div
                key={request.id}
                className="rounded-[24px] border border-black/10 bg-white px-5 py-5 shadow-[0_12px_30px_-26px_rgba(0,0,0,0.5)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                      Mentee
                    </p>
                    <h3 className="mt-2 text-lg font-semibold">
                      {request.menteeName}
                    </h3>
                    <p className="mt-1 text-xs text-black/60">
                      {request.admissionNo} • {request.class} • {request.menteeUsername}
                    </p>
                  </div>
                  <div className="rounded-full border border-black/10 bg-[#f6efe1] px-3 py-1 text-xs uppercase tracking-[0.2em] text-black/60">
                    Priority {request.priority}
                  </div>
                </div>

                <p className="mt-4 text-sm text-black/70">{request.reason}</p>

                <div className="mt-4 grid gap-3 text-sm text-black/70 sm:grid-cols-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-black/50">
                      Interests
                    </p>
                    <p className="mt-1">{request.interests || '—'}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-black/50">
                      Goals
                    </p>
                    <p className="mt-1">{request.goals || '—'}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-black/50">
                      Skills
                    </p>
                    <p className="mt-1">{request.skills || '—'}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs uppercase tracking-[0.2em] ${request.status === 'ACCEPTED'
                        ? 'bg-emerald-100 text-emerald-700'
                        : request.status === 'REJECTED'
                          ? 'bg-rose-100 text-rose-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                  >
                    {request.status}
                  </span>
                  <span className="text-xs text-black/50">
                    {new Date(request.createdAt).toLocaleString()}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  {request.menteeMentorId && request.status === 'PENDING' ? (
                    <span className="text-base text-rose-600">
                      Mentee already assigned.
                    </span>
                  ) : (
                    <>
                      <button
                        type="button"
                        disabled={decided || savingId === request.id}
                        onClick={() => handleDecision(request.id, 'ACCEPTED')}
                        className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs uppercase tracking-[0.2em] text-emerald-700 transition hover:border-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        disabled={decided || savingId === request.id}
                        onClick={() => handleDecision(request.id, 'REJECTED')}
                        className="rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs uppercase tracking-[0.2em] text-rose-700 transition hover:border-rose-300 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        Reject
                      </button>
                    </>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
