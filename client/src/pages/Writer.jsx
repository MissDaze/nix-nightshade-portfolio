import { useState, useEffect } from 'react'
import { bestiaryEntries } from '../data/bestiary'

function BestiaryImage({ entry }) {
  const [failed, setFailed] = useState(false)
  const src = entry.image || entry.externalImage

  if (!src || failed) {
    return (
      <div className="bestiary-img-placeholder">
        <span>{entry.name}</span>
      </div>
    )
  }

  return (
    <img
      className="bestiary-img"
      src={src}
      alt={entry.name}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  )
}

function MediumArticles() {
  const [articles, setArticles] = useState([])
  const [state, setState]       = useState('loading') // loading | ok | error | unconfigured

  useEffect(() => {
    fetch('/api/medium-articles')
      .then(r => r.json())
      .then(data => {
        if (!data.configured) {
          setState('unconfigured')
        } else if (data.articles.length > 0) {
          setArticles(data.articles)
          setState('ok')
        } else {
          setState('error')
        }
      })
      .catch(() => setState('error'))
  }, [])

  if (state === 'loading') {
    return <p className="medium-state">Loading articles…</p>
  }

  if (state === 'unconfigured') {
    return <p className="medium-state">Medium RSS not yet configured.</p>
  }

  if (state === 'error') {
    return <p className="medium-state">Articles unavailable right now.</p>
  }

  return (
    <div className="medium-list">
      {articles.map((a, i) => (
        <div key={i} className="medium-item">
          <div className="medium-title">{a.title}</div>
          {a.description && <p className="medium-excerpt">{a.description}</p>}
          <a
            href={a.link}
            target="_blank"
            rel="noopener noreferrer"
            className="medium-link"
          >
            Read on Medium →
          </a>
        </div>
      ))}
    </div>
  )
}

export default function Writer() {
  return (
    <main className="page writer-page">
      <div className="container">
        <h1 className="writer-page-title">The Writer</h1>
        <p className="writer-tagline">
          Half-moth, half-mouth, half-somewhere-else.
        </p>

        {/* ── Metamorph Bestiary ── */}
        <div className="section-label">I. Metamorph Bestiary</div>
        <p className="bestiary-intro">
          An illustrated bestiary of small, furred, holy things. Pen and ink on aged parchment. Poems written in the dark. An ongoing collection — twelve pieces loosed so far.
        </p>

        <div className="bestiary-grid">
          {bestiaryEntries.map(entry => (
            <div key={entry.id} className="bestiary-card">
              <BestiaryImage entry={entry} />
              <div className="bestiary-card-body">
                <div className="bestiary-roman">{entry.roman}</div>
                <div className="bestiary-name">{entry.name}</div>
                <p className="bestiary-poem">{entry.poem}</p>
              </div>
            </div>
          ))}
        </div>

        <hr className="copper-rule" />

        {/* ── Poems ── */}
        <div className="poems-section">
          <div className="section-label">II. Poems</div>
          <div className="poems-list">
            {bestiaryEntries.map(entry => (
              <div key={entry.id} className="poem-entry">
                <div className="poem-name">{entry.name}</div>
                <p className="poem-text">{entry.poem}</p>
              </div>
            ))}
          </div>
        </div>

        <hr className="copper-rule" />

        {/* ── Medium ── */}
        <div className="medium-section">
          <div className="section-label">III. Writing on Medium</div>
          <MediumArticles />
        </div>
      </div>
    </main>
  )
}
