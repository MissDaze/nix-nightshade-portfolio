import { Link } from 'react-router-dom'

export default function About() {
  return (
    <main className="page about-page">
      <div className="container--narrow">
        <h1 className="about-page-title">About</h1>

        <div className="about-body">
          <p>
            Most professionals specialise. I never could — not because of a lack of focus, but because of an excess of it.
          </p>
          <p>
            I'm neurodivergent, which means my mind doesn't idle. It moves between disciplines the way others move between tabs — pulling patterns across domains, finding connections that specialists miss, building things quickly because the whole shape of a problem is already visible before I start. This isn't a liability. It's the only reason any of this exists.
          </p>
          <p>
            I came up through clinical and forensic nursing — environments where precision isn't a preference, it's a condition of not causing harm. That background installed something that doesn't go away: an instinct for accuracy under pressure, a high tolerance for complexity, and a particular kind of calm when things are difficult. I carried it out of healthcare and into everything else.
          </p>
          <p>
            The creative life ran alongside the clinical one, and eventually overtook it. Fiction first — speculative, strange, character-led. Then poetry, which started as overflow and became its own practice. Then visual art: the Metamorph Bestiary, pen and ink, creatures that are half-metaphor and half-genuine. These aren't side projects. They're primary modes of thinking.
          </p>
          <p>
            AI came in through the back door — I started annotating and evaluating, found I was good at it, and ended up deep in adversarial prompt engineering, rubric development, and the particular kind of reasoning you need to understand where models break. Then I started building with the tools I'd been stress-testing, and the builds turned out to be real things that real people use.
          </p>
          <p>
            The through-line, if you're looking for one, is pattern recognition and precision. The nursing work, the creative work, the AI work — they look different from the outside. From the inside, they all require the same thing: the ability to hold a complex system in view and understand where the edges are.
          </p>
          <p>
            I'm based in Melbourne. I work remotely and asynchronously. I'm not interested in volume for its own sake.
          </p>
          <p>
            The question isn't what I do. It's what I could do for you.
          </p>

          <Link to="/hire" className="about-cta-link">Hire me →</Link>
        </div>
      </div>
    </main>
  )
}
