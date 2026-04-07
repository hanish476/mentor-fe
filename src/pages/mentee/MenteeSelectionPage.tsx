import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import {
  fetchMentorNamesForSelection,
  fetchMenteeSelections,
  saveMenteeSelections,
} from '../../api/mentee'
import type { MentorNameItem, MenteeSelection } from '../../types/api'

type SelectionDraft = {
  priority: number
  mentorId: string
  reason: string
}

const createDefaultDrafts = (): SelectionDraft[] =>
  Array.from({ length: 5 }, (_, index) => ({
    priority: index + 1,
    mentorId: '',
    reason: '',
  }))

export default function MenteeSelectionPage() {
  const [mentors, setMentors] = useState<MentorNameItem[]>([])
  const [drafts, setDrafts] = useState<SelectionDraft[]>(createDefaultDrafts)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const [mentorList, selections] = await Promise.all([
          fetchMentorNamesForSelection(),
          fetchMenteeSelections(),
        ])
        setMentors(mentorList)
        setDrafts((prev) => applySelections(prev, selections))
      } catch {
        setError('Unable to load mentor selections.')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  const handleChange =
    (index: number, field: keyof SelectionDraft) =>
    (event: ChangeEvent<HTMLSelectElement | HTMLTextAreaElement>) => {
      const value = event.target.value
      setDrafts((prev) =>
        prev.map((item, idx) =>
          idx === index ? { ...item, [field]: value } : item,
        ),
      )
    }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    const payload = drafts.map((item) => ({
      mentorId: Number(item.mentorId),
      priority: item.priority,
      reason: item.reason.trim(),
    }))

    for (const item of payload) {
      if (!item.mentorId || !Number.isFinite(item.mentorId)) {
        setError('All five mentors must be selected.')
        return
      }
      if (!item.reason) {
        setError('Reason is required for each selection.')
        return
      }
      if (item.reason.length > 500) {
        setError('Each reason must be 500 characters or less.')
        return
      }
    }

    const mentorIds = payload.map((item) => item.mentorId)
    if (new Set(mentorIds).size !== mentorIds.length) {
      setError('Each selection must have a unique mentor.')
      return
    }

    setSaving(true)
    try {
      const updated = await saveMenteeSelections({ selections: payload })
      setDrafts((prev) => applySelections(prev, updated))
      setSuccess('Selections saved successfully.')
    } catch {
      setError('Unable to save selections. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const mentorOptions = useMemo(() => {
    const sorted = [...mentors].sort((a, b) => {
      const aLabel = a.name.toLowerCase()
      const bLabel = b.name.toLowerCase()
      return aLabel.localeCompare(bLabel)
    })

    return sorted.map((mentor) => ({
      value: mentor.id.toString(),
      label: mentor.name,
    }))
  }, [mentors])

  if (loading) {
    return (
      <div className="rounded-[28px] border border-black/10 bg-white/70 p-8">
        Loading mentor selection...
      </div>
    )
  }

  return (
    <section className="rounded-[28px] border border-black/10 bg-white/70 p-8 shadow-[0_18px_45px_-40px_rgba(0,0,0,0.6)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-black/60">
            Mentor Selection
          </p>
          <h2 className="font-display text-2xl">Rank your mentors</h2>
          <p className="mt-2 text-sm text-black/70">
            Select five mentors and explain why each is a good fit.
          </p>
        </div>
        <div className="rounded-full border border-black/10 bg-[#f6efe1] px-4 py-2 text-xs uppercase tracking-[0.25em]">
          5 priorities
        </div>
      </div>

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        {drafts.map((draft, index) => (
          <div
            key={draft.priority}
            className="rounded-[24px] border border-black/10 bg-white px-5 py-5 shadow-[0_12px_30px_-26px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-center justify-between">
              <div className="text-xs uppercase tracking-[0.3em] text-black/50">
                Priority {draft.priority}
              </div>
              <div className="rounded-full border border-black/10 bg-[#f6efe1] px-3 py-1 text-xs uppercase tracking-[0.2em] text-black/60">
                Required
              </div>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1.4fr]">
              <label className="block">
                <span className="text-xs uppercase tracking-[0.2em] text-black/50">
                  Mentor
                </span>
                <select
                  value={draft.mentorId}
                  onChange={handleChange(index, 'mentorId')}
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
                >
                  <option value="">Select mentor</option>
                  {mentorOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-xs uppercase tracking-[0.2em] text-black/50">
                  Reason (max 500)
                </span>
                <textarea
                  rows={3}
                  maxLength={500}
                  value={draft.reason}
                  onChange={handleChange(index, 'reason')}
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
                />
              </label>
            </div>
          </div>
        ))}

        <button
          type="submit"
          disabled={saving}
          className="w-full rounded-2xl bg-[#1c1b16] px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#f6efe1] transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? 'Saving...' : 'Save selections'}
        </button>

        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        {success ? <p className="text-sm text-emerald-700">{success}</p> : null}
      </form>
    </section>
  )
}

function applySelections(
  drafts: SelectionDraft[],
  selections: MenteeSelection[],
) {
  if (!selections || selections.length === 0) {
    return drafts
  }

  const lookup = new Map<number, MenteeSelection>()
  selections.forEach((selection) => {
    lookup.set(selection.priority, selection)
  })

  return drafts.map((draft) => {
    const selection = lookup.get(draft.priority)
    if (!selection) return draft
    return {
      ...draft,
      mentorId: selection.mentorId.toString(),
      reason: selection.reason,
    }
  })
}
