import { useEffect, useMemo, useState } from 'react'
import { fetchCredentials } from '../api/admin'
import type { IssuedCredential } from '../types/api'

type RoleFilter = 'ALL' | 'MENTOR' | 'MENTEE'

const roleOptions: RoleFilter[] = ['ALL', 'MENTOR', 'MENTEE']

export default function CredentialPrintPage() {
  const [role, setRole] = useState<RoleFilter>('ALL')
  const [classLabel, setClassLabel] = useState('')
  const [dateLabel, setDateLabel] = useState('')
  const [items, setItems] = useState<IssuedCredential[]>([])
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const data = await fetchCredentials(role)
        setItems(data)
        setSelected(new Set(data.map((item) => item.id)))
      } catch {
        setError('Unable to load credentials.')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [role])

  const toggle = (id: number) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const visible = useMemo(
    () => items.filter((item) => selected.has(item.id)),
    [items, selected],
  )

  const handleGenerate = () => {
    if (visible.length === 0) return
    const html = buildHtml(visible, {
      classLabel: classLabel.trim(),
      dateLabel: dateLabel.trim(),
    })
    const win = window.open('', '_blank')
    if (!win) return
    win.document.write(html)
    win.document.close()
    win.focus()
    win.print()
  }

  return (
    <section className="rounded-[28px] border border-black/10 bg-white/70 p-8 shadow-[0_18px_45px_-40px_rgba(0,0,0,0.6)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-black/60">
            Credentials
          </p>
          <h2 className="font-display text-2xl">Print login details</h2>
          <p className="mt-2 text-sm text-black/70">
            Select mentors or mentees and generate a printable PDF.
          </p>
        </div>
        <button
          type="button"
          onClick={handleGenerate}
          disabled={visible.length === 0}
          className="rounded-full bg-[#1c1b16] px-5 py-2 text-xs uppercase tracking-[0.2em] text-[#f6efe1] disabled:cursor-not-allowed disabled:opacity-60"
        >
          Generate PDF
        </button>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 rounded-full border border-black/10 bg-[#f6efe1] px-4 py-2 text-xs uppercase tracking-[0.2em] text-black/70">
          Role
          <select
            value={role}
            onChange={(event) => setRole(event.target.value as RoleFilter)}
            className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs"
          >
            {roleOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs uppercase tracking-[0.2em] text-black/70">
          Class
          <input
            type="text"
            placeholder="10-A"
            value={classLabel}
            onChange={(event) => setClassLabel(event.target.value)}
            className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs"
          />
        </div>
        <div className="flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs uppercase tracking-[0.2em] text-black/70">
          Date
          <input
            type="text"
            placeholder="07 Apr 2026"
            value={dateLabel}
            onChange={(event) => setDateLabel(event.target.value)}
            className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs"
          />
        </div>
        <div className="text-xs uppercase tracking-[0.2em] text-black/50">
          Selected: {selected.size}
        </div>
      </div>

      {loading ? (
        <p className="mt-6 text-sm text-black/60">Loading credentials...</p>
      ) : error ? (
        <p className="mt-6 text-sm text-red-600">{error}</p>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-black/10 bg-white p-4">
            <h3 className="text-sm font-semibold text-black">Select users</h3>
            <p className="mt-1 text-xs text-black/60">
              These selections will be used for printing cards.
            </p>
            <div className="mt-4 max-h-[420px] space-y-2 overflow-auto pr-2 text-sm">
              {items.map((item) => (
                <label
                  key={item.id}
                  className="flex items-center gap-3 rounded-xl border border-black/10 bg-[#f6efe1] px-3 py-2"
                >
                  <input
                    type="checkbox"
                    checked={selected.has(item.id)}
                    onChange={() => toggle(item.id)}
                  />
                  <div>
                    <div className="text-sm font-medium text-black">
                      {item.name ?? item.username}
                    </div>
                    <div className="text-xs text-black/60">
                      {item.role} • {item.username}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-black/10 bg-[#1c1b16] p-4 text-[#f6efe1]">
            <h3 className="text-sm font-semibold">Print preview</h3>
            <p className="mt-1 text-xs text-[#f6efe1]/70">
              Cards will be arranged in 3 columns with username and password.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {visible.slice(0, 9).map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#f6efe1]/30 px-3 py-3 text-[10px]"
                >
                  <div className="text-[9px] uppercase tracking-[0.2em] text-[#f6efe1]/60">
                    {item.role}
                  </div>
                  <div className="mt-2 font-semibold">{item.username}</div>
                  <div className="mt-1">{item.password}</div>
                </div>
              ))}
              {visible.length === 0 ? (
                <div className="col-span-3 text-xs text-[#f6efe1]/60">
                  No users selected.
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

function buildHtml(
  items: IssuedCredential[],
  header: { classLabel?: string; dateLabel?: string },
) {
  const cards = items
    .map(
      (item) => `
      <div class="card">
        <div class="card-inner">
          <div class="card-header">
            <span class="card-role">${escapeHtml(item.role)}</span>
            <span class="card-id">#${item.id}</span>
          </div>
          <div class="card-body">
            <div class="field">
              <label>Username</label>
              <div class="value">${escapeHtml(item.username)}</div>
            </div>
            <div class="field">
              <label>Password</label>
              <div class="value mono">${escapeHtml(item.password)}</div>
            </div>
          </div>
          <div class="card-footer">
            Generated via Admin Portal
          </div>
        </div>
      </div>
    `,
    )
    .join('')

  return `
  <!DOCTYPE html>
  <html>
    <head>
      <title>Credentials - ${header.classLabel || 'Export'}</title>
      <style>
        @page { 
          size: A4; 
          margin: 15mm; 
        }
        
        body { 
          font-family: "Inter", "Segoe UI", Helvetica, Arial, sans-serif; 
          margin: 0; 
          color: #1c1b16; 
          background: white;
          -webkit-print-color-adjust: exact;
        }

        .page-header { 
          display: flex; 
          justify-content: space-between; 
          align-items: baseline;
          border-bottom: 2px solid #1c1b16;
          padding-bottom: 8px;
          margin-bottom: 24px;
        }

        .page-title { font-size: 18px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; }
        .page-meta { font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #666; }

        .grid { 
          display: grid; 
          grid-template-columns: repeat(3, 1fr); 
          gap: 0; /* Removing gap to use borders as cutting guides */
          border-top: 1px dashed #ccc;
          border-left: 1px dashed #ccc;
        }

        .card { 
          border-right: 1px dashed #ccc;
          border-bottom: 1px dashed #ccc;
          padding: 20px;
          min-height: 120px;
          break-inside: avoid;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .card-role { 
          font-size: 9px; 
          font-weight: 800;
          text-transform: uppercase; 
          letter-spacing: 0.15em; 
          background: #1c1b16;
          color: #f6efe1;
          padding: 2px 6px;
          border-radius: 3px;
        }

        .card-id { font-size: 9px; color: #aaa; }

        .field { margin-bottom: 8px; }
        
        .field label { 
          display: block; 
          font-size: 8px; 
          text-transform: uppercase; 
          color: #888; 
          margin-bottom: 2px;
          font-weight: 600;
        }

        .value { 
          font-size: 13px; 
          font-weight: 500; 
          color: #1c1b16;
        }

        .mono { 
          font-family: "Courier New", Courier, monospace; 
          font-size: 12px;
          letter-spacing: 0.05em;
        }

        .card-footer {
          margin-top: 12px;
          padding-top: 8px;
          border-top: 1px solid #f0f0f0;
          font-size: 7px;
          text-transform: uppercase;
          color: #bbb;
          text-align: center;
        }
      </style>
    </head>
    <body>
      <div class="page-header">
        <div class="page-title">Access Credentials</div>
        <div class="page-meta">
          ${header.classLabel ? `<span>Class: ${escapeHtml(header.classLabel)}</span> &nbsp;&nbsp;` : ''}
          <span>Date: ${escapeHtml(header.dateLabel ?? new Date().toLocaleDateString())}</span>
        </div>
      </div>
      <div class="grid">
        ${cards}
      </div>
    </body>
  </html>
  `
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
