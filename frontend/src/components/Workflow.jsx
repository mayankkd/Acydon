import React from 'react';

const steps = [
  {
    step: '01',
    title: 'Connect',
    description: 'Connect your development workspace.',
  },
  {
    step: '02',
    title: 'Understand',
    description: 'Pulse organizes your activity.',
  },
  {
    step: '03',
    title: 'Ship',
    description: 'Use the overview to stay focused.',
  },
];

export default function Workflow() {
  return (
    <section className="how-it-works-section" id="how-it-works">
      <div className="section-container">
        <div className="section-header-editorial">
          <div className="section-label">Workflow</div>
          <h2 className="section-headline">How it works</h2>
          <p className="section-description">
            Zero setup overhead. Connect your repositories and get immediate visibility in seconds.
          </p>
        </div>

        <div className="workflow-steps-wrapper">
          {/* Connector Line */}
          <div className="workflow-connector-line" aria-hidden="true"></div>

          <div className="workflow-steps-grid">
            {steps.map((item) => (
              <div key={item.step} className="workflow-step-card">
                <div className="workflow-step-badge">{item.step}</div>
                <h3 className="workflow-step-title">{item.title}</h3>
                <p className="workflow-step-text">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
