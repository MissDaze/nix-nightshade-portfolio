import { Link } from 'react-router-dom'

const sections = [
  {
    roman: 'Piece I',
    title: 'The Writer',
    summary: 'Fiction, poetry, and visual storytelling. A creative practice built over years, spanning speculative fiction, a dark illustrated bestiary, and poetry that moves between the gothic and the precise.',
    href: '/pieces/writer',
  },
  {
    roman: 'Piece II',
    title: 'The Builder',
    summary: 'Rapid business tool builds using AI and modern web stacks. From competitive audit platforms to e-commerce to fine art real estate tools — built fast, built properly.',
    href: '/pieces/builder',
  },
  {
    roman: 'Piece III',
    title: 'The Analyst',
    summary: 'AI evaluation, adversarial prompt engineering, data annotation, and ground truth authoring. Precision work that requires understanding how models think and where they break.',
    href: '/pieces/analyst',
  },
]

export default function Pieces() {
  return (
    <main className="page pieces-page">
      <div className="container">
        <h1 className="pieces-hero-title">The Pieces</h1>

        {sections.map((s, i) => (
          <div key={s.roman}>
            <div className="pieces-section">
              <div className="section-label">{s.roman}</div>
              <h2 className="section-title">{s.title}</h2>
              <p className="pieces-summary">{s.summary}</p>
              <Link to={s.href} className="pieces-link">See the work →</Link>
            </div>
            {i < sections.length - 1 && <hr className="copper-rule" />}
          </div>
        ))}
      </div>
    </main>
  )
}
