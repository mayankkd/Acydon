import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-left">
          <span className="footer-brand">Pulse</span>
          <span>© {currentYear} Pulse Technologies</span>
          <span className="footer-status-pill">
            <span className="status-dot-green" aria-hidden="true"></span>
            <span>All systems normal</span>
          </span>
        </div>

        <div className="footer-links">
          <a
            href="#top"
            className="footer-link"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Back to top ↑
          </a>
          <a
            href="#product"
            className="footer-link"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('product')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Product
          </a>
          <a
            href="#how-it-works"
            className="footer-link"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            How it works
          </a>
        </div>
      </div>
    </footer>
  );
}
