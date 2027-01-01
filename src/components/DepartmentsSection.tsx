import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { DepartmentId } from '../config/siteConfig';
import { DEPARTMENTS } from '../data/catalogue';
import { TitleLockup } from './BrandMark';

interface DepartmentsSectionProps {
  onBrowseDepartmentInList: (dept: DepartmentId) => void;
}

export function DepartmentsSection({ onBrowseDepartmentInList }: DepartmentsSectionProps) {
  const [selected, setSelected] = useState<'all' | DepartmentId>('all');

  const visibleDepartments =
    selected === 'all' ? DEPARTMENTS : DEPARTMENTS.filter((d) => d.id === selected);

  return (
    <section id="departments" className="section-block section-alt" aria-labelledby="departments-heading">
      <div className="container">
        <TitleLockup eyebrow="LEO Supermarket · Departments" tone="mint" />
        <h2 id="departments-heading" className="section-heading">
          Six clean aisles, laid out for quick family trips
        </h2>
        <p className="section-lead">
          Filter by aisle below to inspect what each department carries in this illustrative store concept.
          Tap &ldquo;Browse in list&rdquo; to jump straight into the shopping-list builder with that category selected.
        </p>

        <div className="dept-tabs" role="tablist" aria-label="Filter store departments">
          <button
            type="button"
            role="tab"
            aria-selected={selected === 'all'}
            className={`dept-tab ${selected === 'all' ? 'is-active' : ''}`}
            onClick={() => setSelected('all')}
          >
            All Aisles
          </button>
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept.id}
              type="button"
              role="tab"
              aria-selected={selected === dept.id}
              className={`dept-tab ${selected === dept.id ? 'is-active' : ''}`}
              onClick={() => setSelected(dept.id)}
            >
              <span className="dept-tab-code">{dept.aisleCode}</span>
              <span>{dept.name}</span>
            </button>
          ))}
        </div>

        <div className="dept-grid">
          {visibleDepartments.map((dept) => (
            <article key={dept.id} className="dept-card">
              <div className="dept-card-media">
                <img
                  src={dept.image}
                  alt={dept.imageAlt}
                  width={640}
                  height={400}
                  loading="lazy"
                />
                <span
                  className={`dept-aisle-badge ${
                    dept.accentTone === 'red'
                      ? 'dept-aisle-badge--red'
                      : dept.accentTone === 'mint'
                        ? 'dept-aisle-badge--mint'
                        : ''
                  }`}
                >
                  Aisle {dept.aisleCode}
                </span>
              </div>

              <div className="dept-card-body">
                <h3 className="dept-card-title">{dept.name}</h3>
                <p className="dept-card-summary">{dept.summary}</p>

                <ul className="dept-examples" aria-label={`Illustrative items in ${dept.name}`}>
                  {dept.examples.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="dept-card-footer">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onBrowseDepartmentInList(dept.id)}
                  >
                    Browse in list
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
