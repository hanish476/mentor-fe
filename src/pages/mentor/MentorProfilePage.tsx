
import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ChangeEvent,
} from 'react'
import { fetchMentorProfile, updateMentorProfile } from '../../api/mentor'
import type { MentorProfile, MentorProfileUpdateInput } from '../../types/api'

type MentorProfileForm = {
  name: string
  bio: string
  skills: string
  interests: string
  experience: string
  availability: string
}

const buildForm = (profile: MentorProfile | null): MentorProfileForm => ({
  name: profile?.name ?? '',
  bio: profile?.bio ?? '',
  skills: profile?.skills ?? '',
  interests: profile?.interests ?? '',
  experience: profile?.experience ?? '',
  availability: profile?.availability ?? '',
})

type MentorSecurityForm = {
  username: string
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

const buildSecurityForm = (profile: MentorProfile | null): MentorSecurityForm => ({
  username: profile?.username ?? '',
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
})

const toNullIfEmpty = (value: string) => (value.trim() === '' ? null : value)

export default function MentorProfilePage() {
  const [profile, setProfile] = useState<MentorProfile | null>(null)
  const [form, setForm] = useState<MentorProfileForm>(() => buildForm(null))
  const [securityForm, setSecurityForm] = useState<MentorSecurityForm>(() =>
    buildSecurityForm(null),
  )
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [savingSecurity, setSavingSecurity] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [securityError, setSecurityError] = useState('')
  const [securitySuccess, setSecuritySuccess] = useState('')
  const [showSecurity, setShowSecurity] = useState(false)

  const completion = useMemo(() => {
    const fields = [
      form.name,
      form.bio,
      form.skills,
      form.interests,
      form.experience,
      form.availability,
    ]
    const completed = fields.filter((value) => value.trim() !== '').length
    return { completed, total: fields.length }
  }, [form])

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const data = await fetchMentorProfile()
        setProfile(data)
        setForm(buildForm(data))
        setSecurityForm(buildSecurityForm(data))
      } catch {
        setError('Unable to load mentor profile.')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  const hasChanges = useMemo(() => {
    if (!profile) return true
    return (
      form.name !== (profile.name ?? '') ||
      form.bio !== (profile.bio ?? '') ||
      form.skills !== (profile.skills ?? '') ||
      form.interests !== (profile.interests ?? '') ||
      form.experience !== (profile.experience ?? '') ||
      form.availability !== (profile.availability ?? '')
    )
  }, [form, profile])

  const hasSecurityChanges = useMemo(() => {
    if (!profile) return true
    return (
      securityForm.username !== profile.username ||
      securityForm.currentPassword.trim() !== '' ||
      securityForm.newPassword.trim() !== '' ||
      securityForm.confirmPassword.trim() !== ''
    )
  }, [profile, securityForm])

  const handleChange =
    (field: keyof MentorProfileForm) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }))
    }

  const handleSecurityChange =
    (field: keyof MentorSecurityForm) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      setSecurityForm((prev) => ({ ...prev, [field]: event.target.value }))
    }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!profile) {
      setError('Profile not loaded yet.')
      return
    }

    const payload: MentorProfileUpdateInput = {}

    if (form.name !== (profile.name ?? '')) {
      payload.name = toNullIfEmpty(form.name)
    }

    if (form.bio !== (profile.bio ?? '')) {
      payload.bio = toNullIfEmpty(form.bio)
    }

    if (form.skills !== (profile.skills ?? '')) {
      payload.skills = toNullIfEmpty(form.skills)
    }

    if (form.interests !== (profile.interests ?? '')) {
      payload.interests = toNullIfEmpty(form.interests)
    }

    if (form.experience !== (profile.experience ?? '')) {
      payload.experience = toNullIfEmpty(form.experience)
    }

    if (form.availability !== (profile.availability ?? '')) {
      payload.availability = toNullIfEmpty(form.availability)
    }

    if (Object.keys(payload).length === 0) {
      setSuccess('No changes to save.')
      return
    }

    setSaving(true)
    try {
      const updated = await updateMentorProfile(payload)
      setProfile(updated)
      setForm(buildForm(updated))
      setSuccess('Profile updated successfully.')
    } catch {
      setError('Unable to update profile. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleSecuritySubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!profile) return

    setSecurityError('')
    setSecuritySuccess('')

    const payload: MentorProfileUpdateInput = {}

    if (securityForm.username.trim() !== profile.username) {
      payload.username = securityForm.username.trim()
    }

    const wantsPasswordChange =
      securityForm.currentPassword.trim() !== '' ||
      securityForm.newPassword.trim() !== '' ||
      securityForm.confirmPassword.trim() !== ''

    if (wantsPasswordChange) {
      if (!securityForm.currentPassword.trim()) {
        setSecurityError('Enter your current password.')
        return
      }
      if (!securityForm.newPassword.trim()) {
        setSecurityError('Enter a new password.')
        return
      }
      if (securityForm.newPassword !== securityForm.confirmPassword) {
        setSecurityError('New password and confirm password do not match.')
        return
      }

      payload.currentPassword = securityForm.currentPassword
      payload.newPassword = securityForm.newPassword
    }

    if (Object.keys(payload).length === 0) {
      setSecuritySuccess('No changes to save.')
      return
    }

    setSavingSecurity(true)
    try {
      const updated = await updateMentorProfile(payload)
      setProfile(updated)
      setSecurityForm(buildSecurityForm(updated))
      setSecuritySuccess('Credentials updated successfully.')
    } catch {
      setSecurityError('Unable to update credentials. Please try again.')
    } finally {
      setSavingSecurity(false)
    }
  }

  if (loading) {
    return (
      <div className="rounded-[28px] border border-black/10 bg-white/70 p-8">
        Loading profile...
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="rounded-[28px] border border-black/10 bg-white/70 p-8">
        {error || 'Profile not available.'}
      </div>
    )
  }

  return (
    <section className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-[28px] border border-black/10 bg-white/70 p-8 shadow-[0_20px_50px_-40px_rgba(0,0,0,0.6)]">
        <p className="text-xs uppercase tracking-[0.3em] text-black/60">
          Mentor Profile
        </p>
        <div className="mt-3 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl">Public profile</h2>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-black/50">
              {completion.completed}/{completion.total} fields completed
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSecurityError('')
              setSecuritySuccess('')
              setShowSecurity(true)
            }}
            className="flex h-14 w-14 items-center justify-center rounded-full border border-black/10 bg-[#f6efe1] text-lg font-semibold uppercase tracking-[0.08em] text-black/70 shadow-[0_12px_30px_-20px_rgba(0,0,0,0.6)] transition hover:-translate-y-0.5"
          >
            {profile.username?.slice(0, 2).toUpperCase() || 'ME'}
          </button>
        </div>
        <p className="mt-2 text-sm text-black/70">
          This information will be visible to mentees. Keep it concise and
          specific.
        </p>
        <button
          type="button"
          onClick={() => {
            setSecurityError('')
            setSecuritySuccess('')
            setShowSecurity(true)
          }}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs uppercase tracking-[0.2em] text-black/70 transition hover:border-black/30"
        >
          Edit credentials
        </button>

        <form className="mt-6 space-y-8" onSubmit={handleSubmit}>
          <div className="rounded-2xl border border-black/10 bg-white/80 p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-black">About you</h3>
              <span className="text-xs uppercase tracking-[0.2em] text-black/50">
                Visible to mentees
              </span>
            </div>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-black/70">
                  Full name
                </span>
                <input
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange('name')}
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
                />
                <p className="mt-2 text-xs text-black/50">
                  This appears on your mentor card.
                </p>
              </label>

              <label className="block md:col-span-2">
                <span className="text-sm font-medium text-black/70">Bio</span>
                <textarea
                  rows={3}
                  placeholder="Short intro"
                  value={form.bio}
                  onChange={handleChange('bio')}
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
                />
                <p className="mt-2 text-xs text-black/50">
                  Keep it to 2–3 short sentences.
                </p>
              </label>
            </div>
          </div>

          <div className="rounded-2xl border border-black/10 bg-white/80 p-5">
            <h3 className="text-sm font-semibold text-black">Expertise</h3>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-black/70">Skills</span>
                <input
                  type="text"
                  placeholder="Design, Product, React"
                  value={form.skills}
                  onChange={handleChange('skills')}
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
                />
                <p className="mt-2 text-xs text-black/50">
                  Comma-separated keywords.
                </p>
              </label>

              <label className="block">
                <span className="text-sm font-medium text-black/70">
                  Interests
                </span>
                <input
                  type="text"
                  placeholder="UX research, Leadership"
                  value={form.interests}
                  onChange={handleChange('interests')}
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
                />
                <p className="mt-2 text-xs text-black/50">
                  What you enjoy mentoring on.
                </p>
              </label>

              <label className="block">
                <span className="text-sm font-medium text-black/70">
                  Experience
                </span>
                <input
                  type="text"
                  placeholder="8 years in SaaS"
                  value={form.experience}
                  onChange={handleChange('experience')}
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
                />
                <p className="mt-2 text-xs text-black/50">
                  Highlight your years or domain.
                </p>
              </label>

              <label className="block">
                <span className="text-sm font-medium text-black/70">
                  Availability
                </span>
                <input
                  type="text"
                  placeholder="Evenings, Weekends"
                  value={form.availability}
                  onChange={handleChange('availability')}
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
                />
                <p className="mt-2 text-xs text-black/50">
                  Days or time slots you can mentor.
                </p>
              </label>
            </div>
          </div>

          <div className="sticky bottom-4 rounded-2xl border border-black/10 bg-white px-4 py-4 shadow-[0_16px_40px_-30px_rgba(0,0,0,0.6)]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs uppercase tracking-[0.2em] text-black/50">
                {completion.completed}/{completion.total} completed
              </div>
              <button
                type="submit"
                disabled={saving || !hasChanges}
                className="rounded-full bg-[#1c1b16] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6efe1] transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? 'Saving...' : 'Save profile'}
              </button>
            </div>
            {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
            {success ? (
              <p className="mt-3 text-sm text-emerald-700">{success}</p>
            ) : null}
          </div>
        </form>
      </div>

      <div className="rounded-[28px] border border-black/10 bg-[#f6efe1] p-8">
        <h3 className="font-display text-xl">Preview & status</h3>
        <p className="mt-2 text-sm text-black/70">
          This is what mentees will see on your public card.
        </p>

        <div className="mt-6 space-y-4 rounded-2xl border border-black/10 bg-white px-5 py-5 text-sm">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-black/50">
              Name
            </p>
            <p className="mt-2 text-lg font-semibold">
              {form.name.trim() || 'Add your name'}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-black/50">
              Bio
            </p>
            <p className="mt-2 text-black/70">
              {form.bio.trim() || 'Share a short intro about yourself.'}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                Skills
              </p>
              <p className="mt-2 text-black/70">
                {form.skills.trim() || 'Add top skills'}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                Interests
              </p>
              <p className="mt-2 text-black/70">
                {form.interests.trim() || 'Add focus areas'}
              </p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                Experience
              </p>
              <p className="mt-2 text-black/70">
                {form.experience.trim() || 'Add experience'}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                Availability
              </p>
              <p className="mt-2 text-black/70">
                {form.availability.trim() || 'Add availability'}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-2 text-xs text-black/60">
          <div>
            Username: <span className="font-medium">{profile.username}</span>
          </div>
          <div>
            Status: <span className="font-medium">{profile.status}</span>
          </div>
          <div>
            Joined:{' '}
            <span className="font-medium">
              {new Date(profile.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      {showSecurity ? (
        <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px]">
          <div className="absolute right-0 top-0 h-full w-full max-w-md border-l border-black/10 bg-white px-6 py-8 shadow-[0_20px_50px_-40px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-black/60">
                  Account
                </p>
                <h3 className="mt-2 font-display text-xl">Credentials</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowSecurity(false)}
                className="rounded-full border border-black/10 px-3 py-2 text-xs uppercase tracking-[0.2em] text-black/70"
              >
                Close
              </button>
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSecuritySubmit}>
              <label className="block">
                <span className="text-sm font-medium text-black/70">
                  Username
                </span>
                <input
                  type="text"
                  value={securityForm.username}
                  onChange={handleSecurityChange('username')}
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-black/70">
                  Current password
                </span>
                <input
                  type="password"
                  value={securityForm.currentPassword}
                  onChange={handleSecurityChange('currentPassword')}
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-black/70">
                  New password
                </span>
                <input
                  type="password"
                  value={securityForm.newPassword}
                  onChange={handleSecurityChange('newPassword')}
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-black/70">
                  Confirm new password
                </span>
                <input
                  type="password"
                  value={securityForm.confirmPassword}
                  onChange={handleSecurityChange('confirmPassword')}
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
                />
              </label>

              <button
                type="submit"
                disabled={savingSecurity || !hasSecurityChanges}
                className="w-full rounded-2xl bg-[#1c1b16] px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#f6efe1] transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
              >
                {savingSecurity ? 'Saving...' : 'Update credentials'}
              </button>

              {securityError ? (
                <p className="text-sm text-red-600">{securityError}</p>
              ) : null}
              {securitySuccess ? (
                <p className="text-sm text-emerald-700">{securitySuccess}</p>
              ) : null}
            </form>
          </div>
        </div>
      ) : null}
    </section>
  )
}
