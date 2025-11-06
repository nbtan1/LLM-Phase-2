import React, { useEffect, useMemo, useState } from 'react'
import { MatchResult } from '../components/MatchResult'
import type { ComparisonResult } from '../types/Comparison'
import { matchService } from '../services/matchService'
import { getDummyCv, LEVELS, LEVEL_LABELS, ROLES, ROLE_LABELS } from '../utils/dummyCvs'
import { getDummyJd } from '../utils/dummyJds'

export default function JobDetails() {
  const [selectedRole, setSelectedRole] = useState<'product_manager' | 'truck_driver' | 'barista'>('product_manager')
  const [selectedLevel, setSelectedLevel] = useState<'junior' | 'mid' | 'senior'>('mid')
  const [candidateRole, setCandidateRole] = useState<'product_manager' | 'truck_driver' | 'barista'>('product_manager')
  const [candidateLevel, setCandidateLevel] = useState<'junior' | 'mid' | 'senior'>('mid')
  const [result, setResult] = useState<ComparisonResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const jdText = useMemo(() => getDummyJd(selectedRole, selectedLevel), [selectedRole, selectedLevel])
  const cvText = useMemo(() => getDummyCv(candidateRole, candidateLevel), [candidateRole, candidateLevel])

  useEffect(() => {
    let cancelled = false
    async function run() {
      setLoading(true)
      setError(null)
      try {
        const res = await matchService.compare({ candidateText: cvText, jobDescriptionText: jdText })
        if (!cancelled) setResult(res)
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Failed to compare')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    run()
    return () => { cancelled = true }
  }, [cvText, jdText])

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 24, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <header style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <h1 style={{ margin: 0 }}>{ROLE_LABELS[selectedRole]} — {LEVEL_LABELS[selectedLevel]}</h1>
        <p style={{ color: '#555', margin: 0 }}>Example job details page with an in-line match preview.</p>
      </header>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button
          style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}
        >
          Apply now
        </button>
        <button
          style={{ background: '#0ea5e9', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}
        >
          Save job
        </button>
        <span style={{ fontSize: 12, color: '#666', alignSelf: 'center' }}>Buttons are non-functional in this demo</span>
      </div>

      <section style={{ border: '1px solid #eee', borderRadius: 12, padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, gap: 12, flexWrap: 'wrap' }}>
          <strong style={{ fontSize: 14 }}>Match preview (based on your profile)</strong>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <label style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <span style={{ fontSize: 12 }}>Candidate role</span>
              <select value={candidateRole} onChange={(e) => setCandidateRole(e.target.value as any)} style={{ padding: '6px 8px', borderRadius: 6 }}>
                {ROLES.map(r => (
                  <option key={r} value={r}>{ROLE_LABELS[r]}</option>
                ))}
              </select>
            </label>
            <label style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <span style={{ fontSize: 12 }}>Level</span>
              <select value={candidateLevel} onChange={(e) => setCandidateLevel(e.target.value as any)} style={{ padding: '6px 8px', borderRadius: 6 }}>
                {LEVELS.map(l => (
                  <option key={l} value={l}>{LEVEL_LABELS[l]}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {error && <div style={{ color: '#b91c1c' }}>{error}</div>}
        {loading && <div style={{ color: '#666' }}>Computing match…</div>}
        {result && <MatchResult result={result} />}
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h2 style={{ margin: 0 }}>Job description</h2>
        <article style={{ whiteSpace: 'pre-wrap', lineHeight: 1.5, color: '#222' }}>
          {jdText}
        </article>
      </section>

      <aside style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <label style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: '#333' }}>Change job role</span>
          <select value={selectedRole} onChange={(e) => setSelectedRole(e.target.value as any)} style={{ padding: '6px 8px', borderRadius: 6 }}>
            {ROLES.map(r => (
              <option key={r} value={r}>{ROLE_LABELS[r]}</option>
            ))}
          </select>
        </label>
        <label style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: '#333' }}>Change job level</span>
          <select value={selectedLevel} onChange={(e) => setSelectedLevel(e.target.value as any)} style={{ padding: '6px 8px', borderRadius: 6 }}>
            {LEVELS.map(l => (
              <option key={l} value={l}>{LEVEL_LABELS[l]}</option>
            ))}
          </select>
        </label>
      </aside>
    </div>
  )
}


