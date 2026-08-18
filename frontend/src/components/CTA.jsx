import React from 'react';

export default function CTA({ onOpenDemo }) {
  return (
    <section className="final-cta-section" id="cta">
      <div className="section-container">
        <div className="cta-box">
          <h2 className="cta-headline">Less noise. Better shipping.</h2>
          <p className="cta-text">A clearer view of your development workflow.</p>
          <button
            type="button"
            className="btn-cta-large"
            onClick={onOpenDemo}
          >
            Open demo →
          </button>
        </div>
      </div>
    </section>
  );
}
