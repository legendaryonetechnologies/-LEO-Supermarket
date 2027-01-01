import { useState } from 'react';
import { ChevronDown, Clock } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { FAQ_ITEMS } from '../data/catalogue';
import { TitleLockup } from './BrandMark';

export function HoursFaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section id="hours-faq" className="section-block" aria-labelledby="hours-faq-heading">
      <div className="container">
        <TitleLockup eyebrow="LEO Supermarket · Hours & FAQ" tone="red" />
        <h2 id="hours-faq-heading" className="section-heading">
          Illustrative hours &amp; helpful demo answers
        </h2>

        <div className="hours-faq-grid">
          <div className="hours-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Clock size={18} aria-hidden="true" style={{ color: 'var(--mint-accent)' }} />
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>
                Store Hours (Placeholder)
              </h3>
            </div>
            <p style={{ margin: '8px 0 0', fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
              Sample timings only. Replace with owner-confirmed hours before publishing a live store site.
            </p>

            <ul className="hours-list">
              {siteConfig.placeholders.hoursSummary.map((row) => (
                <li key={row.day}>
                  <strong style={{ color: 'var(--ink-primary)' }}>{row.day}</strong>
                  <span style={{ color: 'var(--ink-secondary)' }} className="tabular-nums">
                    {row.time}
                  </span>
                </li>
              ))}
            </ul>

            <p style={{ margin: '14px 0 0', fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
              {siteConfig.placeholders.parkingNote}
            </p>
          </div>

          <div className="faq-list" role="region" aria-label="Frequently asked questions">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.16s ease',
                        color: 'var(--red-primary)',
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div id={`faq-panel-${item.id}`} className="faq-answer">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
