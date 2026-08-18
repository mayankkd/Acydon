import React from 'react';

export default function Hero({ onOpenDemo }) {
  const handleScrollToWorkflow = (e) => {
    e.preventDefault();
    const element = document.getElementById('how-it-works');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section" id="top">
      <div className="section-container">
        <div className="hero-content">
          {/* Subtle Tag / Status */}
          <div className="hero-tag">
            <span className="tag-dot" aria-hidden="true"></span>
            <span>Pulse Developer Workspace</span>
          </div>

          {/* Editorial Title */}
          <h1 className="hero-title">
            Ship faster.<br />
            See everything.
          </h1>

          {/* Supporting Text */}
          <p className="hero-subtitle">
            Pulse gives developers one clear view of projects, activity, and deployments.
          </p>

          {/* Hero CTAs */}
          <div className="hero-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={onOpenDemo}
            >
              Open demo →
            </button>

            <a
              href="#how-it-works"
              className="btn-secondary-link"
              onClick={handleScrollToWorkflow}
            >
              See how it works
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
