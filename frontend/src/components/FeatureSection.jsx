import React from 'react';

const features = [
  {
    index: '01',
    title: 'Understand',
    quote: 'See what changed across your projects.',
    spec: 'Unified commit & event tracking across repositories',
  },
  {
    index: '02',
    title: 'Focus',
    quote: 'Find the work that actually needs attention.',
    spec: 'Instant visibility on active pull requests and blocked issues',
  },
  {
    index: '03',
    title: 'Ship',
    quote: 'Keep deployments visible from commit to production.',
    spec: 'Live environment health without switching dashboard tabs',
  },
];

export default function FeatureSection() {
  return (
    <section className="why-pulse-section" id="why-pulse">
      <div className="section-container">
        <div className="section-header-editorial">
          <div className="section-label">Why Pulse</div>
          <h2 className="section-headline">Engineered for clarity</h2>
          <p className="section-description">
            A minimalist workspace designed to cut through noise and keep engineering teams aligned on execution.
          </p>
        </div>

        <div className="features-three-col-grid">
          {features.map((item) => (
            <div key={item.index} className="feature-column-card">
              <div className="feature-card-header">
                <div className="feature-index">{item.index}</div>
                <h3 className="feature-title">{item.title}</h3>
              </div>
              <p className="feature-body">“{item.quote}”</p>
              <div className="feature-micro-spec">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>{item.spec}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
