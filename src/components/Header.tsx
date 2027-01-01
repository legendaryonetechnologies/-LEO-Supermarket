import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  totalListItems: number;
}

export function Header({ totalListItems }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  return (
    <>
      <div className="demo-strip" role="note" aria-label="Demo notice">
        <div className="container demo-strip-inner">
          <span className="demo-strip-brand">
            <img
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              width={18}
              height={18}
              style={{ borderRadius: 4, objectFit: 'cover' }}
            />
            <span>{siteConfig.demoNotice}</span>
          </span>
          <span>Illustrative catalogue &amp; local list only — no online checkout</span>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a href="#hero" aria-label={`${siteConfig.brandName} home`}>
            <BrandMark size="md" showSubtitle />
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {siteConfig.navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href="#shopping-list"
              className="list-badge-btn"
              aria-label={`View local shopping list (${totalListItems} items)`}
            >
              <ShoppingBag size={16} aria-hidden="true" />
              <span>List</span>
              <span className="list-count tabular-nums">{totalListItems}</span>
            </a>

            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMenuOpen(false);
          }}
        >
          <div className="mobile-menu-panel">
            <div style={{ paddingBottom: 12, borderBottom: '1px solid var(--border-subtle)' }}>
              <BrandMark size="sm" showSubtitle />
            </div>
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#enquiry"
              className="btn btn-primary"
              style={{ marginTop: 12 }}
              onClick={() => setMenuOpen(false)}
            >
              Visit / Bulk Enquiry
            </a>
          </div>
        </div>
      )}
    </>
  );
}
