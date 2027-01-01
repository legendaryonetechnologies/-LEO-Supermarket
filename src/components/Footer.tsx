import { siteConfig } from '../config/siteConfig';
import { BrandMark } from './BrandMark';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <BrandMark size="lg" showSubtitle inverted />
            <p style={{ margin: '14px 0 0', maxWidth: '42ch', fontSize: '0.88rem', color: '#D3CBC0' }}>
              {siteConfig.demoNotice} Built as a static single-page landing website showcasing
              neighbourhood supermarket browsing, a local shopping-list builder, and enquiry preview.
            </p>
            <p style={{ margin: '10px 0 0', maxWidth: '46ch', fontSize: '0.78rem', color: '#ABA296' }}>
              {siteConfig.privacyNote}
            </p>
          </div>

          <div>
            <h2 className="footer-heading">Explore Sections</h2>
            <ul className="footer-links">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Demo Status</h2>
            <ul className="footer-links" style={{ color: '#D3CBC0' }}>
              <li>Static React + Vite build</li>
              <li>No backend, database, or login</li>
              <li>No checkout or live inventory</li>
              <li>Editable config in src/config/</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2027 {siteConfig.brandName} (Fictional Demo)</span>

          <a
            href={siteConfig.logo.creditUrl}
            target="_blank"
            rel="noreferrer"
            className="footer-credit"
          >
            <img
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              width={24}
              height={24}
              style={{ borderRadius: 6, objectFit: 'cover', background: '#000' }}
            />
            <span>{siteConfig.logo.creditLine}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
