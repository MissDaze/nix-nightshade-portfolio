export default function Analyst() {
  return (
    <main className="page analyst-page">
      <div className="container">
        <h1 className="analyst-page-title">The Analyst</h1>

        <div className="analyst-section">
          <h2 className="analyst-heading">AI Evaluation</h2>
          <p className="analyst-body">
            Evaluating model outputs for accuracy, reasoning quality, and alignment. Adversarial prompt engineering and stress-testing — finding the edges of what models can and cannot do reliably. Ground truth authoring, rubric development, and peer QA calibration. This is precision work that requires understanding how AI thinks, not just how to use it.
          </p>
        </div>

        <hr className="copper-rule" />

        <div className="analyst-section">
          <h2 className="analyst-heading">Data Annotation</h2>
          <p className="analyst-body">
            Structured annotation across multiple domains, with a consistent standard of precision under production conditions. Experience with complex edge cases, ambiguous inputs, and the kind of judgment calls that annotation guides don't always cover. Quality over volume — every time.
          </p>
        </div>
      </div>
    </main>
  )
}
