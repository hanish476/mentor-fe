import { useState, type FormEvent } from 'react'
import { uploadMentees } from '../api/admin'
import type { MenteeUploadResult } from '../types/api'

export default function MenteeUploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [result, setResult] = useState<MenteeUploadResult | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleDownloadTemplate = () => {
    const header = ['SI No', 'Admission Number', 'Name', 'Class']
    const sample = ['1', 'ADM-001', 'Student Name', '10-A']
    const csvRows = [header, sample]
      .map((row) =>
        row
          .map((cell) => `"${cell.replace(/"/g, '""')}"`)
          .join(','),
      )
      .join('\n')

    const blob = new Blob([csvRows], {
      type: 'text/csv;charset=utf-8;',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'mentees-template.csv'
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setResult(null)

    if (!file) {
      setError('Please choose an Excel file')
      return
    }

    setLoading(true)

    try {
      const data = await uploadMentees(file)
      setResult(data)
      setFile(null)
    } catch {
      setError('Upload failed. Check your file and login status.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-[28px] border border-black/10 bg-white/70 p-8 shadow-[0_20px_50px_-40px_rgba(0,0,0,0.6)]">
        <p className="text-xs uppercase tracking-[0.3em] text-black/60">
          Upload Mentees
        </p>
        <h2 className="mt-2 font-display text-2xl">Import mentee Excel</h2>
        <p className="mt-2 text-sm text-black/70">
          Upload a sheet with columns: SI number, admission number, name, class.
        </p>
        <button
          type="button"
          onClick={handleDownloadTemplate}
          className="mt-4 inline-flex items-center justify-center rounded-full border border-black/10 bg-[#f6efe1] px-4 py-2 text-xs uppercase tracking-[0.2em] text-black/70 transition hover:-translate-y-0.5"
        >
          Download template
        </button>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-medium text-black/70">
              Excel file (.xlsx)
            </span>
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={(event) =>
                setFile(event.target.files?.[0] ?? null)
              }
              className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm file:mr-4 file:rounded-full file:border-0 file:bg-[#f6efe1] file:px-4 file:py-2 file:text-xs file:uppercase file:tracking-[0.2em] file:text-black/70"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-[#1c1b16] px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#f6efe1] transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? 'Uploading...' : 'Upload and generate'}
          </button>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}
        </form>

        {result ? (
          <div className="mt-8 space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-black">Created</h3>
              <div className="mt-2 overflow-hidden rounded-2xl border border-black/10 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#f6efe1] text-xs uppercase tracking-[0.2em] text-black/60">
                    <tr>
                      <th className="px-3 py-2">Admission</th>
                      <th className="px-3 py-2">Name</th>
                      <th className="px-3 py-2">Class</th>
                      <th className="px-3 py-2">Username</th>
                      <th className="px-3 py-2">Password</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5">
                    {result.created.map((item) => (
                      <tr key={`${item.admissionNo}-${item.username}`}>
                        <td className="px-3 py-2">{item.admissionNo}</td>
                        <td className="px-3 py-2">{item.name}</td>
                        <td className="px-3 py-2">{item.class}</td>
                        <td className="px-3 py-2">{item.username}</td>
                        <td className="px-3 py-2 font-medium">
                          {item.password}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {result.errors.length > 0 ? (
              <div>
                <h3 className="text-sm font-semibold text-black">Errors</h3>
                <ul className="mt-2 space-y-2 text-sm text-red-600">
                  {result.errors.map((item) => (
                    <li key={`${item.row}-${item.reason}`}>
                      Row {item.row}: {item.reason}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="rounded-[28px] border border-black/10 bg-[#f6efe1] p-8">
        <h3 className="font-display text-xl">Upload checklist</h3>
        <ul className="mt-4 space-y-3 text-sm text-black/70">
          <li>Make sure headers are clearly labeled.</li>
          <li>Each admission number must be unique.</li>
          <li>Passwords will be generated automatically.</li>
        </ul>
        <div className="mt-6 rounded-2xl border border-dashed border-black/20 bg-white/70 px-4 py-4 text-xs text-black/60">
          After upload, you will receive generated usernames and passwords.
        </div>
      </div>
    </section>
  )
}
