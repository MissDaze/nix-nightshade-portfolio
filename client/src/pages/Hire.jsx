import { useState } from 'react'

export default function Hire() {
  const [form, setForm]       = useState({ name: '', email: '', phone: '', query: '' })
  const [status, setStatus]   = useState('idle') // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = e => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.query.trim()) return

    setStatus('submitting')
    setErrorMsg('')

    try {
      const res  = await fetch('/api/contact', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(form),
      })
      const data = await res.json()

      if (data.success) {
        setStatus('success')
      } else {
        setErrorMsg(data.error || 'Something went wrong.')
        setStatus('error')
      }
    } catch {
      setErrorMsg('Something went wrong. Try again or email me directly.')
      setStatus('error')
    }
  }

  return (
    <main className="page hire-page">
      <div className="container">
        <h1 className="hire-page-title">Hire Me</h1>

        {/* ── What you can hire me for ── */}
        <div className="hire-services">
          <div>
            <h2 className="hire-service-title">Creative &amp; Written Work</h2>
            <p className="hire-service-body">
              Fiction, speculative narrative, poetry, creative direction, written content that requires genuine craft rather than volume.
            </p>
          </div>
          <div>
            <h2 className="hire-service-title">AI Evaluation &amp; Annotation</h2>
            <p className="hire-service-body">
              Model output evaluation, adversarial prompt engineering, ground truth authoring, rubric development, peer QA. Remote, async, precise.
            </p>
          </div>
          <div>
            <h2 className="hire-service-title">Rapid Tool Builds</h2>
            <p className="hire-service-body">
              Web-based business tools, AI-integrated applications, e-commerce builds, audit platforms. Fast turnaround. Production-ready.
            </p>
          </div>
        </div>

        <hr className="copper-rule" />

        {/* ── How I work ── */}
        <h2 className="hire-how-title">How I work</h2>
        <ul className="hire-how-list">
          <li>Remote and async only</li>
          <li>Text-based communication preferred</li>
          <li>Fast turnaround without cutting corners</li>
        </ul>

        <hr className="copper-rule" />

        {/* ── Contact form ── */}
        <h2 className="hire-form-title">Get in touch</h2>

        {status === 'success' ? (
          <p className="form-success">Thanks. I'll be in touch.</p>
        ) : (
          <form className="hire-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="name">Name *</label>
              <input
                className="form-input"
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">Email *</label>
              <input
                className="form-input"
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="phone">Phone</label>
              <input
                className="form-input"
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                autoComplete="tel"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="query">Your Query *</label>
              <textarea
                className="form-textarea"
                id="query"
                name="query"
                value={form.query}
                onChange={handleChange}
                rows={6}
                required
              />
            </div>

            <button
              className="form-submit"
              type="submit"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'Sending…' : 'Send it.'}
            </button>

            {status === 'error' && (
              <p className="form-error">
                {errorMsg || 'Something went wrong. Try again or email me directly.'}
              </p>
            )}
          </form>
        )}
      </div>
    </main>
  )
}
