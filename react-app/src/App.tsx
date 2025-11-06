import React, { useEffect, useMemo, useState } from 'react'
import Compare from './pages/Compare'
import JobDetails from './pages/JobDetails'

type RouteKey = 'compare' | 'job'

function getRouteFromHash(hash: string): RouteKey {
  const clean = hash.replace(/^#\/?/, '')
  if (clean.startsWith('compare')) return 'compare'
  return 'job'
}

function App() {
  const [hash, setHash] = useState<string>(window.location.hash || '#/job')

  useEffect(() => {
    function onHashChange() {
      setHash(window.location.hash || '#/job')
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const route = useMemo<RouteKey>(() => getRouteFromHash(hash), [hash])

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: 16 }}>
      <nav style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16 }}>
        <a href="#/compare" style={{ textDecoration: 'none' }}>
          <button style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #ddd', background: route === 'compare' ? '#eef2ff' : '#fff', cursor: 'pointer' }}>
            Comparison
          </button>
        </a>
        <a href="#/job" style={{ textDecoration: 'none' }}>
          <button style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #ddd', background: route === 'job' ? '#eef2ff' : '#fff', cursor: 'pointer' }}>
            Job details (with results)
          </button>
        </a>
      </nav>

      {route === 'compare' ? <Compare /> : <JobDetails />}
    </div>
  )
}

export default App

