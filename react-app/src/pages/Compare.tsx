import React, { useMemo, useState } from 'react'
import { TextAreaField } from '../components/TextAreaField'
import { matchService } from '../services/matchService'
import type { ComparisonResult } from '../types/Comparison'
import { MatchResult } from '../components/MatchResult'
import { getDummyCv, LEVELS, LEVEL_LABELS, ROLES, ROLE_LABELS } from '../utils/dummyCvs'
import { getDummyJd } from '../utils/dummyJds'

export default function Compare() {
  const [cv, setCv] = useState('')
  const [jd, setJd] = useState('')
  const [selectedRole, setSelectedRole] = useState<'product_manager' | 'truck_driver' | 'barista'>('product_manager')
  const [selectedLevel, setSelectedLevel] = useState<'junior' | 'mid' | 'senior'>('junior')
  const [selectedJdRole, setSelectedJdRole] = useState<'product_manager' | 'truck_driver' | 'barista'>('product_manager')
  const [selectedJdLevel, setSelectedJdLevel] = useState<'junior' | 'mid' | 'senior'>('junior')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<ComparisonResult | null>(null)

  const isDisabled = useMemo(() => {
    const minChars = 60
    return loading || cv.trim().length < minChars || jd.trim().length < minChars
  }, [loading, cv, jd])

  async function onCompare() {
    setError(null)
    setResult(null)
    setLoading(true)
    try {
      const res = await matchService.compare({ candidateText: cv, jobDescriptionText: jd })
      setResult(res)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to compare')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: 24, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <header>
        <h1 style={{ margin: 0 }}>JD ⇄ CV Matcher</h1>
        <p style={{ color: '#555', marginTop: 8 }}>Paste a job description and a candidate CV to compute a match score.</p>
      </header>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 14, color: '#333' }}>Role</span>
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value as any)}
            style={{ padding: '6px 8px', borderRadius: 6 }}
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>{ROLE_LABELS[r]}</option>
            ))}
          </select>
        </label>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 14, color: '#333' }}>Level</span>
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value as any)}
            style={{ padding: '6px 8px', borderRadius: 6 }}
          >
            {LEVELS.map((l) => (
              <option key={l} value={l}>{LEVEL_LABELS[l]}</option>
            ))}
          </select>
        </label>
        <button
          onClick={() => setCv(getDummyCv(selectedRole, selectedLevel))}
          style={{
            background: '#0ea5e9',
            color: 'white',
            padding: '8px 12px',
            border: 'none',
            borderRadius: 8,
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Insert dummy CV
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <TextAreaField
          label="Candidate CV / Profile"
          value={cv}
          onChange={setCv}
          placeholder="Paste candidate CV or profile text here..."
          rows={18}
        />
        <TextAreaField
          label="Job Description"
          value={jd}
          onChange={setJd}
          placeholder="Paste job description text here..."
          rows={18}
        />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 14, color: '#333' }}>JD Role</span>
          <select
            value={selectedJdRole}
            onChange={(e) => setSelectedJdRole(e.target.value as any)}
            style={{ padding: '6px 8px', borderRadius: 6 }}
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>{ROLE_LABELS[r]}</option>
            ))}
          </select>
        </label>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 14, color: '#333' }}>JD Level</span>
          <select
            value={selectedJdLevel}
            onChange={(e) => setSelectedJdLevel(e.target.value as any)}
            style={{ padding: '6px 8px', borderRadius: 6 }}
          >
            {LEVELS.map((l) => (
              <option key={l} value={l}>{LEVEL_LABELS[l]}</option>
            ))}
          </select>
        </label>
        <button
          onClick={() => setJd(getDummyJd(selectedJdRole, selectedJdLevel))}
          style={{
            background: '#10b981',
            color: 'white',
            padding: '8px 12px',
            border: 'none',
            borderRadius: 8,
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Insert dummy JD
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button
          onClick={onCompare}
          disabled={isDisabled}
          style={{
            background: isDisabled ? '#999' : '#2563eb',
            color: 'white',
            padding: '10px 16px',
            border: 'none',
            borderRadius: 8,
            fontWeight: 700,
            cursor: isDisabled ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Comparing…' : 'Compare'}
        </button>
        <span style={{ fontSize: 12, color: '#666' }}>Minimum 60 characters in each field</span>
      </div>

      {error && (
        <div style={{ color: '#b91c1c' }}>{error}</div>
      )}

      {result && (
        <section style={{ border: '1px solid #eee', borderRadius: 12, padding: 16 }}>
          <MatchResult result={result} />
        </section>
      )}
    </div>
  )
}


