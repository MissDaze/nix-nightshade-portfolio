import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const TITLE = 'welcome to the, many pieces of me'
const CHAR_INTERVAL = Math.round(3000 / TITLE.length)

export default function Home() {
  const [count, setCount]            = useState(0)
  const [done, setDone]              = useState(false)
  const [showName, setShowName]      = useState(false)
  const [showDesc, setShowDesc]      = useState(false)

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      i++
      setCount(i)
      if (i >= TITLE.length) {
        clearInterval(timer)
        setDone(true)
        setTimeout(() => setShowName(true), 350)
        setTimeout(() => setShowDesc(true), 850)
      }
    }, CHAR_INTERVAL)
    return () => clearInterval(timer)
  }, [])

  return (
    <main className="page">
      {/* ── Hero ── */}
      <section className="home-hero">
        <h1 className={`home-hero-title${done ? '' : ' revealing'}`}>
          {TITLE.slice(0, count)}
        </h1>

        <p className={`home-hero-name${showName ? ' visible' : ''}`}>
          Nix Nightshade
        </p>

        <p className={`home-hero-descriptor${showDesc ? ' visible' : ''}`}>
          AI Evaluator &nbsp;·&nbsp; Writer &nbsp;·&nbsp; Builder
        </p>

        <div className="home-scroll" aria-hidden="true">↓</div>
      </section>

      {/* ── Intro ── */}
      <section className="home-intro">
        <div className="container--narrow">
          <div className="home-intro-body">
            <p>Most professionals specialise. I never could — not because of a lack of focus, but because of an excess of it.</p>
            <p>I'm neurodivergent, which means my mind doesn't idle. It moves between disciplines the way others move between tabs — pulling patterns across domains, finding connections that specialists miss, building things quickly because the whole shape of a problem is already visible before I start.</p>
            <p>Over the years that restlessness produced something unusual: a background in clinical and forensic nursing that taught me precision under pressure, a creative practice spanning fiction, poetry, and visual art, and a deep immersion in AI — evaluating it, stress-testing it, annotating it, and building tools with it.</p>
            <p>These aren't separate careers. They're the same mind, applied differently.</p>
            <p>The question isn't what I do. It's what I could do for you.</p>
          </div>
        </div>
      </section>

      {/* ── Cards ── */}
      <section className="home-cards">
        <div className="container">
          <div className="home-cards-grid">
            <Link to="/pieces/writer" className="home-card">
              <div className="home-card-label">Piece I</div>
              <div className="home-card-title">The Writer</div>
            </Link>
            <Link to="/pieces/builder" className="home-card">
              <div className="home-card-label">Piece II</div>
              <div className="home-card-title">The Builder</div>
            </Link>
            <Link to="/pieces/analyst" className="home-card">
              <div className="home-card-label">Piece III</div>
              <div className="home-card-title">The Analyst</div>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
