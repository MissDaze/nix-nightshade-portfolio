import { useState } from 'react'

const builds = [
  {
    name: 'Local Visibility Audit',
    url: 'https://local-visibility-audit-production-fee3.up.railway.app',
    description:
      'AI-powered competitive audit tool for local businesses. Pulls live Google Maps data, benchmarks against top 20 competitors, and streams a consultant-grade report in real time.',
  },
  {
    name: 'The Full Picture',
    url: 'https://the-full-picture-production-e540.up.railway.app',
    description:
      'Fine art for real estate. Original hyper-local artwork staged digitally on property listings, printed for the sale, and gifted to buyers at settlement.',
  },
  {
    name: 'Sassy Vintage Tee',
    url: 'https://finalsass-production.up.railway.app',
    description:
      'End-to-end pre-order e-commerce build. Limited drop graphic tee store with checkout, newsletter signup, and full compliance pages.',
  },
  {
    name: 'VulnLab',
    url: 'https://vulnlab-production-ad16.up.railway.app',
    description:
      'Intentionally vulnerable web application built for controlled security research and testing environments.',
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
