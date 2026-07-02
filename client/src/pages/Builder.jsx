import { useState } from 'react'

const builds = [
  {
    name: 'Healthcare Lead-Gen & Outreach Pipeline',
    url: 'https://app-production-18c6.up.railway.app',
    description:
      "A complete lead-generation research pipeline built for the healthcare industry, spanning the US and Australia — designed as the proof-of-concept for a larger production system. Rather than a static list bought off a vendor, this tool actively searches live business directories in real time for clinics and staffing agencies matching a target profile, then hands each one to an AI model that writes a genuinely personalized opening line for a cold email — not a mail-merge template with fields swapped in, an actual sentence composed fresh for that specific business, its size, and its niche. Behind the scenes, the system pulls from multiple search queries in parallel and carefully interleaves the results so no single market — US or Australia — crowds out the other, quietly removes duplicate entries, and automatically retries when an AI service is temporarily overloaded rather than simply failing. Once a batch is ready, one click pushes the entire set into a live spreadsheet for review. It's also built to grow: several fields are currently populated with realistic placeholder data, deliberately shaped to match exactly what a real data-enrichment service would return, so wiring in a live provider later is a small swap, not a rebuild.",
  },
  {
    name: 'Local Visibility Audit',
    url: 'https://local-visibility-audit-production-fee3.up.railway.app',
    description:
      "A diagnostic tool that gives a local business a real, structured picture of how visible they actually are online — not a vague single score, but a breakdown across nine separate categories: how complete their Google Business Profile is, how consistent their listings are across the web, how they stack up against nearby competitors, how technically sound their website is, how much trust and credibility they're signalling, and more. Each category is scored and weighted differently depending on the business's actual industry, since what matters for a dental clinic isn't what matters for a plumber — the engine underneath knows the difference. Behind the scenes, it pulls live data, runs it through a purpose-built scoring and benchmarking system, and streams the finished analysis back through an AI model in real time — so instead of waiting on a static PDF days later, you watch a consultant-grade report get written in front of you.",
  },
  {
    name: 'The Full Picture',
    url: 'https://the-full-picture-production-e540.up.railway.app',
    description:
      "An idea built specifically for real estate: instead of generic staging or a stock canvas print, this project pairs a property listing with original, hyper-local artwork — art that's actually about the neighbourhood the home sits in, staged digitally onto the listing photos so a buyer can picture it in place, then printed for real and gifted to the buyer once the sale settles. The site itself is deliberately simple by design — a fast static build with no backend, no database, and no admin panel, because the actual product here is the art and the real-estate relationship, not a piece of software. Every collection lives as plain image files and a small data file, so adding a brand-new local art collection is as easy as dropping in images, no code changes required. It's a good example of matching the build to the actual problem: some ideas need a complex backend, and some just need to load fast, look beautiful, and get out of the way.",
  },
  {
    name: 'Sassy Vintage Tee',
    url: 'https://finalsass-production.up.railway.app',
    description:
      "A real, working pre-order storefront built for a limited apparel drop — not a mockup, an actual store that takes real payment. A customer picks a colourway of the tee, the site creates a live Stripe Checkout session for the exact product and price, collects a genuine shipping and billing address restricted to Australian orders, and hands off to Stripe's own secure payment page rather than handling any card details directly — which is the right way to do it, since card numbers should never touch a server you built yourself. The listing is upfront about being a pre-order too, with the actual print and ship window built right into the checkout copy, so buyers know exactly what they're getting into and when. It also ships with the legal groundwork a real store needs — terms, privacy, and refund pages — rather than treating that as an afterthought bolted on later.",
  },
  {
    name: 'VulnLab',
    url: 'https://vulnlab-production-ad16.up.railway.app',
    description:
      "A deliberately broken web application — built on purpose to be broken, the opposite of everything else on this page. Where every other project here is built to work correctly and securely, VulnLab exists as a safe, contained sandbox for practicing how to find and exploit real security flaws: it seeds itself with fake user accounts protected by weak, easily-crackable password hashing, plants a genuine SQL injection flaw in its search feature (the kind of bug that lets someone manipulate a database query just by typing something unexpected into a search box), and includes a command injection vulnerability in a network diagnostic tool that lets malicious input run arbitrary commands on the server. Nothing on it is a real account or real data — it's a controlled training ground, the kind of project that only makes sense to build once you understand these vulnerabilities well enough to intentionally recreate them for others to practice against.",
  },
]

function BuildCard({ build }) {
  const [imgFailed, setImgFailed] = useState(false)
  const thumbUrl = `https://api.microlink.io?url=${encodeURIComponent(build.url)}&screenshot=true&meta=false&embed=screenshot.url`

  return (
    <div className="build-card">
      {imgFailed ? (
        <div className="build-thumb-fallback">Screenshot unavailable</div>
      ) : (
        <img
          className="build-thumb"
          src={thumbUrl}
          alt={`${build.name} screenshot`}
          onError={() => setImgFailed(true)}
          loading="lazy"
        />
      )}
      <div className="build-card-body">
        <div className="build-name">{build.name}</div>
        <p className="build-desc">{build.description}</p>
        <a
          href={build.url}
          target="_blank"
          rel="noopener noreferrer"
          className="build-link"
        >
          Visit site →
        </a>
      </div>
    </div>
  )
}

export default function Builder() {
  return (
    <main className="page builder-page">
      <div className="container">
        <h1 className="builder-page-title">The Builder</h1>

        <p className="builder-intro">
          Rapid build is not an accident — it's a discipline. When the full shape of a problem is visible before you start, the build becomes execution rather than exploration. These are tools built for real purposes, deployed and live.
        </p>

        <div className="builds-grid">
          {builds.map(b => <BuildCard key={b.name} build={b} />)}
        </div>
      </div>
    </main>
  )
}
