import { useEffect, useMemo, useState, type FormEvent, type ChangeEvent } from 'react'
import { fetchMenteeProfile, updateMenteeProfile } from '../../api/mentee'
import type {
  MenteeProfile,
  MenteeProfileUpdateInput,
} from '../../types/api'

type MenteeProfileForm = {
  admissionNo: string
  name: string
  class: string
  interests: string
  goals: string
  skills: string
}

type MenteeSecurityForm = {
  username: string
  currentPassword: string
  newPassword: string
  confirmPassword: string
}


const buildProfileForm = (profile: MenteeProfile | null): MenteeProfileForm => ({
  admissionNo: profile?.admissionNo ?? '',
  name: profile?.name ?? '',
  class: profile?.class ?? '',
  interests: profile?.interests ?? '',
  goals: profile?.goals ?? '',
  skills: profile?.skills ?? '',
})

const buildSecurityForm = (profile: MenteeProfile | null): MenteeSecurityForm => ({
  username: profile?.username ?? '',
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
})

const toNullIfEmpty = (value: string) => (value.trim() === '' ? null : value)

export default function MenteeDashboardPage() {
  const [profile, setProfile] = useState<MenteeProfile | null>(null)
  const [form, setForm] = useState<MenteeProfileForm>(() => buildProfileForm(null))
  const [securityForm, setSecurityForm] = useState<MenteeSecurityForm>(() =>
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

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const profileData = await fetchMenteeProfile()
        setProfile(profileData)
        setForm(buildProfileForm(profileData))
        setSecurityForm(buildSecurityForm(profileData))
      } catch {
        setError('Unable to load mentee dashboard.')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  const hasProfileChanges = useMemo(() => {
    if (!profile) return true
    return (
      form.admissionNo !== profile.admissionNo ||
      form.name !== profile.name ||
      form.class !== profile.class ||
      form.interests !== (profile.interests ?? '') ||
      form.goals !== (profile.goals ?? '') ||
      form.skills !== (profile.skills ?? '')
    )
  }, [form, profile])

  const handleChange =
    (field: keyof MenteeProfileForm) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }))
    }

  const handleSecurityChange =
    (field: keyof MenteeSecurityForm) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      setSecurityForm((prev) => ({ ...prev, [field]: event.target.value }))
    }

  const handleProfileSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!profile) return
    setError('')
    setSuccess('')

    const payload: MenteeProfileUpdateInput = {}

    if (form.admissionNo !== profile.admissionNo) {
      payload.admissionNo = form.admissionNo.trim()
    }
    if (form.name !== profile.name) {
      payload.name = form.name.trim()
    }
    if (form.class !== profile.class) {
      payload.class = form.class.trim()
    }
    if (form.interests !== (profile.interests ?? '')) {
      payload.interests = toNullIfEmpty(form.interests)
    }
    if (form.goals !== (profile.goals ?? '')) {
      payload.goals = toNullIfEmpty(form.goals)
    }
    if (form.skills !== (profile.skills ?? '')) {
      payload.skills = toNullIfEmpty(form.skills)
    }

    if (Object.keys(payload).length === 0) {
      setSuccess('No changes to save.')
      return
    }

    setSaving(true)
    try {
      const updated = await updateMenteeProfile(payload)
      setProfile(updated)
      setForm(buildProfileForm(updated))
      setSuccess('Profile updated successfully.')
    } catch {
      setError('Unable to update profile.')
    } finally {
      setSaving(false)
    }
  }

  const handleSecuritySubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!profile) return
    setSecurityError('')
    setSecuritySuccess('')

    const payload: MenteeProfileUpdateInput = {}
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
      const updated = await updateMenteeProfile(payload)
      setProfile(updated)
      setSecurityForm(buildSecurityForm(updated))
      setSecuritySuccess('Credentials updated successfully.')
    } catch {
      setSecurityError('Unable to update credentials.')
    } finally {
      setSavingSecurity(false)
    }
  }

  if (loading) {
    return (
      <div className="rounded-[28px] border border-black/10 bg-white/70 p-8">
        Loading dashboard...
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="rounded-[28px] border border-black/10 bg-white/70 p-8">
        {error || 'Dashboard not available.'}
      </div>
    )
  }

  return (
    <section className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-[28px] border border-black/10 bg-white/70 p-8 shadow-[0_20px_50px_-40px_rgba(0,0,0,0.6)]">
        <p className="text-xs uppercase tracking-[0.3em] text-black/60">
          Mentee Profile
        </p>
        <div className="mt-3 flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl">Build your profile</h2>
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
          Keep your details accurate so mentors can match you effectively.
        </p>

        <form className="mt-6 space-y-5" onSubmit={handleProfileSubmit}>
          <label className="block">
            <span className="text-sm font-medium text-black/70">
              Admission number
            </span>
            <input
              type="text"
              value={form.admissionNo}
              onChange={handleChange('admissionNo')}
              className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-black/70">Name</span>
            <input
              type="text"
              value={form.name}
              onChange={handleChange('name')}
              className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-black/70">Class</span>
            <input
              type="text"
              value={form.class}
              onChange={handleChange('class')}
              className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-black/70">
              Interests
            </span>
            <textarea
              rows={3}
              value={form.interests}
              onChange={handleChange('interests')}
              className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-black/70">Goals</span>
            <textarea
              rows={3}
              value={form.goals}
              onChange={handleChange('goals')}
              className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-black/70">Skills</span>
            <input
              type="text"
              value={form.skills}
              onChange={handleChange('skills')}
              className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:ring-2 focus:ring-black/10"
            />
          </label>

          <button
            type="submit"
            disabled={saving || !hasProfileChanges}
            className="w-full rounded-2xl bg-[#1c1b16] px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#f6efe1] transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save profile'}
          </button>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          {success ? (
            <p className="text-sm text-emerald-700">{success}</p>
          ) : null}
        </form>
      </div>

      <div className="rounded-[28px] border border-black/10 bg-[#f6efe1] p-8">
        <h3 className="font-display text-xl">Profile snapshot</h3>
        <p className="mt-2 text-sm text-black/70">
          Review how mentors will see your profile.
        </p>
        <div className="mt-6 space-y-4 rounded-2xl border border-black/10 bg-white px-5 py-5 text-sm">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-black/50">
              Name
            </p>
            <p className="mt-2 text-lg font-semibold">{form.name || '—'}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                Class
              </p>
              <p className="mt-2 text-black/70">{form.class || '—'}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-black/50">
                Admission
              </p>
              <p className="mt-2 text-black/70">{form.admissionNo || '—'}</p>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-black/50">
              Interests
            </p>
            <p className="mt-2 text-black/70">{form.interests || '—'}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-black/50">
              Goals
            </p>
            <p className="mt-2 text-black/70">{form.goals || '—'}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-black/50">
              Skills
            </p>
            <p className="mt-2 text-black/70">{form.skills || '—'}</p>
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
                disabled={savingSecurity}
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
