import { useState, type FormEvent } from 'react';
import { ArrowDownRight, Search } from 'lucide-react';
import { siteConfig, type DepartmentId } from '../config/siteConfig';
import { DEPARTMENTS } from '../data/catalogue';
import { TitleLockup } from './BrandMark';

interface HeroSectionProps {
  onSearchJump: (query: string) => void;
  onSelectDepartmentJump: (dept: DepartmentId) => void;
}

export function HeroSection({ onSearchJump, onSelectDepartmentJump }: HeroSectionProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchJump(query.trim());
  };

  return (
    <section id="hero" className="hero-section" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div>
          <TitleLockup eyebrow={siteConfig.hero.eyebrow} tone="red" />

          <h1 id="hero-heading" className="hero-title">
            {siteConfig.hero.headline}
          </h1>

          <p className="hero-tamil" lang="ta">
            {siteConfig.tamilAccent}
          </p>

          <p className="hero-sub">{siteConfig.hero.subheadline}</p>

          <form className="hero-search-form" onSubmit={handleSubmit} role="search" aria-label="Search store items">
            <label htmlFor="hero-category-search" className="sr-only">
              Search illustrative groceries or categories
            </label>
            <div className="hero-search-input-wrap">
              <Search size={18} aria-hidden="true" style={{ color: 'var(--ink-muted)', flexShrink: 0 }} />
              <input
                id="hero-category-search"
                type="search"
                className="hero-search-input"
                placeholder="Search rice, milk, tomatoes, soap…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary btn-sm">
              Find in list
            </button>
          </form>

          <div className="hero-chips" aria-label="Quick department shortcuts">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept.id}
                type="button"
                className="chip-btn"
                onClick={() => onSelectDepartmentJump(dept.id)}
              >
                {dept.aisleCode} · {dept.shortName}
              </button>
            ))}
          </div>

          <div className="hero-cta-row">
            <a href="#departments" className="btn btn-primary">
              {siteConfig.hero.primaryCta}
              <ArrowDownRight size={18} aria-hidden="true" />
            </a>
            <a href="#enquiry" className="btn btn-secondary">
              {siteConfig.hero.secondaryCta}
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-frame">
            <img
              src={siteConfig.hero.image.src}
              alt={siteConfig.hero.image.alt}
              width={800}
              height={600}
              fetchPriority="high"
            />
          </div>

          <div className="hero-aisle-strip" aria-label="Department layout preview">
            <div className="hero-aisle-cell">
              <strong>A1 – A2</strong>
              <span>Produce &amp; Pantry</span>
            </div>
            <div className="hero-aisle-cell">
              <strong>A3</strong>
              <span>Dairy &amp; Chilled</span>
            </div>
            <div className="hero-aisle-cell">
              <strong>A4 – A6</strong>
              <span>Care &amp; Packs</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
