import React from 'react'
import type { ComparisonResult } from '../types/Comparison'

function colorForScore(score: number): string {
  if (score >= 75) return '#16a34a' // green-600
  if (score >= 50) return '#f59e0b' // amber-500
  return '#dc2626' // red-600
}

function Bar({ label, score }: { label: string; score: number }) {
  const width = Math.max(2, Math.min(100, Math.round(score)))
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
        <span style={{ fontWeight: 600 }}>{label}</span>
        <span>{Math.round(score)}%</span>
      </div>
      <div style={{ height: 8, background: '#eee', borderRadius: 999 }}>
        <div style={{ width: `${width}%`, height: '100%', background: colorForScore(score), borderRadius: 999 }} />
      </div>
    </div>
  )
}

export function MatchResult({ result }: { result: ComparisonResult }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            background: colorForScore(result.overallScore),
            color: 'white',
            borderRadius: 999,
            padding: '6px 12px',
            fontWeight: 700
          }}
        >
          Overall Match: {Math.round(result.overallScore)}%
        </div>
        {result.modelInfo?.latencyMs !== undefined && (
          <span style={{ color: '#666', fontSize: 12 }}>latency: {result.modelInfo.latencyMs} ms</span>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Bar label="Skills" score={result.breakdown.skills} />
        <Bar label="Experience" score={result.breakdown.experience} />
        <Bar label="Education" score={result.breakdown.education} />
        <Bar label="Keywords" score={result.breakdown.keywords} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div>
          <h3 style={{ margin: '8px 0' }}>Strengths</h3>
          <ul>
            {result.strengths.map((s, i) => (
              <li key={i} style={{ fontSize: 14 }}>• {s}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 style={{ margin: '8px 0' }}>Gaps</h3>
          <ul>
            {result.gaps.map((g, i) => (
              <li key={i} style={{ fontSize: 14 }}>• {g}</li>
            ))}
          </ul>
        </div>
      </div>

      {result.issues.length > 0 && (
        <div>
          <h3 style={{ margin: '8px 0' }}>Issues</h3>
          <ul>
            {result.issues.map((issue, i) => (
              <li key={i} style={{ fontSize: 14 }}>
                [{issue.severity}] {issue.category}: {issue.message}
              </li>
            ))}
          </ul>
        </div>
      )}

      {result.suggestedImprovements.length > 0 && (
        <div>
          <h3 style={{ margin: '8px 0' }}>Suggested Improvements</h3>
          <ul>
            {result.suggestedImprovements.map((tip, i) => (
              <li key={i} style={{ fontSize: 14 }}>• {tip}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}


