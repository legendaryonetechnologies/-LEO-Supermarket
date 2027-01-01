import { Check, Plus } from 'lucide-react';
import { CATALOGUE_ITEMS, DEPARTMENTS } from '../data/catalogue';
import { formatInr } from '../utils/format';
import { TitleLockup } from './BrandMark';

interface WeeklyPicksSectionProps {
  quantities: Record<string, number>;
  onAddItem: (itemId: string) => void;
}

export function WeeklyPicksSection({ quantities, onAddItem }: WeeklyPicksSectionProps) {
  const picks = CATALOGUE_ITEMS.filter((item) => item.isWeeklyPick);

  const getDeptLabel = (deptId: string) =>
    DEPARTMENTS.find((d) => d.id === deptId)?.shortName ?? 'Store';

  return (
    <section id="weekly-picks" className="section-block" aria-labelledby="weekly-picks-heading">
      <div className="container">
        <div className="picks-header-row">
          <div>
            <TitleLockup eyebrow="LEO Supermarket · Illustrative Weekly Picks" tone="red" />
            <h2 id="weekly-picks-heading" className="section-heading">
              Everyday highlights &amp; demo offer tiles
            </h2>
            <p className="section-lead">
              A punchy flyer-style preview of weekly staple highlights. Every rate below is fictional demo
              data—no real-time inventory claim or online checkout.
            </p>
          </div>
          <span className="aisle-tag">Demo Examples · Not Real Offers</span>
        </div>

        <div className="picks-grid">
          {picks.map((item) => {
            const tone = item.pickTileTone ?? 'cream';
            const qty = quantities[item.id] ?? 0;

            return (
              <article key={item.id} className={`pick-tile pick-tile--${tone}`}>
                <div>
                  <div className="pick-tile-top">
                    <span className="pick-badge">{item.tag ?? 'Demo Pick'}</span>
                    <span style={{ fontSize: '0.76rem', fontWeight: 700, opacity: 0.9 }}>
                      {getDeptLabel(item.department)}
                    </span>
                  </div>

                  <h3 className="pick-title">{item.name}</h3>
                  <p className="pick-note">{item.note}</p>
                </div>

                <div className="pick-bottom">
                  <div>
                    <span className="pick-price tabular-nums">{formatInr(item.illustrativePriceInr)}</span>
                    <span className="pick-unit">Illustrative · {item.unit}</span>
                  </div>

                  <button
                    type="button"
                    className="pick-add-btn"
                    onClick={() => onAddItem(item.id)}
                    aria-label={
                      qty > 0
                        ? `Add another ${item.name} to local list (${qty} currently added)`
                        : `Add ${item.name} to local list`
                    }
                  >
                    {qty > 0 ? (
                      <>
                        <Check size={15} aria-hidden="true" />
                        Added ({qty})
                      </>
                    ) : (
                      <>
                        <Plus size={15} aria-hidden="true" />
                        Add to list
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
