import { useMemo, useState } from 'react';
import { ArrowDownToLine, Check, Copy, Minus, Plus, RotateCcw, Search, Trash2 } from 'lucide-react';
import type { DepartmentId } from '../config/siteConfig';
import { CATALOGUE_ITEMS, DEPARTMENTS } from '../data/catalogue';
import { copyTextToClipboard, formatInr } from '../utils/format';
import { TitleLockup } from './BrandMark';

interface ShoppingListSectionProps {
  selectedDept: 'all' | DepartmentId;
  searchQuery: string;
  quantities: Record<string, number>;
  onSelectDept: (dept: 'all' | DepartmentId) => void;
  onSearchChange: (q: string) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onClearList: () => void;
  onSendListToEnquiry: (summaryText: string) => void;
}

export function ShoppingListSection({
  selectedDept,
  searchQuery,
  quantities,
  onSelectDept,
  onSearchChange,
  onUpdateQty,
  onClearList,
  onSendListToEnquiry,
}: ShoppingListSectionProps) {
  const [copied, setCopied] = useState(false);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOGUE_ITEMS.filter((item) => {
      const matchDept = selectedDept === 'all' || item.department === selectedDept;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.unit.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q) ||
        DEPARTMENTS.find((d) => d.id === item.department)?.name.toLowerCase().includes(q);
      return matchDept && matchQuery;
    });
  }, [selectedDept, searchQuery]);

  const savedEntries = useMemo(
    () =>
      CATALOGUE_ITEMS.filter((item) => (quantities[item.id] ?? 0) > 0).map((item) => ({
        item,
        qty: quantities[item.id],
      })),
    [quantities]
  );

  const totalUnits = savedEntries.reduce((sum, entry) => sum + entry.qty, 0);
  const illustrativeTotal = savedEntries.reduce(
    (sum, entry) => sum + entry.item.illustrativePriceInr * entry.qty,
    0
  );

  const buildPlainTextList = () => {
    if (savedEntries.length === 0) return '';
    const lines = savedEntries.map(
      ({ item, qty }) =>
        `- ${item.name} (${item.unit}) × ${qty} — approx. ${formatInr(item.illustrativePriceInr * qty)}`
    );
    return [
      'LEO Supermarket — Local Demo Shopping List',
      '(Illustrative items only — no live stock or checkout)',
      ...lines,
      `Illustrative estimate: ${formatInr(illustrativeTotal)} (${totalUnits} items)`,
    ].join('\n');
  };

  const handleCopyList = async () => {
    const text = buildPlainTextList();
    if (!text) return;
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleResetFilters = () => {
    onSelectDept('all');
    onSearchChange('');
  };

  const getDeptShort = (deptId: DepartmentId) =>
    DEPARTMENTS.find((d) => d.id === deptId)?.shortName ?? deptId;

  return (
    <section id="shopping-list" className="section-block" aria-labelledby="shopping-list-heading">
      <div className="container">
        <TitleLockup eyebrow="LEO Supermarket · Shopping-List Builder" tone="red" />
        <h2 id="shopping-list-heading" className="section-heading">
          Plan your family list before you visit
        </h2>
        <p className="section-lead">
          Filter illustrative staples below, adjust quantities, and copy your local checklist or attach it
          to the Visit / Bulk Enquiry preview. Everything stays in your browser—no checkout or order is placed.
        </p>

        <div className="builder-layout">
          <div>
            <div className="builder-controls">
              <div className="search-box">
                <Search size={18} aria-hidden="true" style={{ color: 'var(--ink-muted)', flexShrink: 0 }} />
                <label htmlFor="catalogue-search" className="sr-only">
                  Filter fictional catalogue items
                </label>
                <input
                  id="catalogue-search"
                  type="search"
                  placeholder="Filter by item name, unit, or department…"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                />
                {(searchQuery || selectedDept !== 'all') && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={handleResetFilters}
                    aria-label="Reset search and department filter"
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    Reset
                  </button>
                )}
              </div>

              <div className="filter-row" role="group" aria-label="Filter items by category">
                <button
                  type="button"
                  className={`dept-tab ${selectedDept === 'all' ? 'is-active' : ''}`}
                  style={{ padding: '7px 13px', fontSize: '0.82rem' }}
                  onClick={() => onSelectDept('all')}
                  aria-pressed={selectedDept === 'all'}
                >
                  All ({CATALOGUE_ITEMS.length})
                </button>
                {DEPARTMENTS.map((dept) => (
                  <button
                    key={dept.id}
                    type="button"
                    className={`dept-tab ${selectedDept === dept.id ? 'is-active' : ''}`}
                    style={{ padding: '7px 13px', fontSize: '0.82rem' }}
                    onClick={() => onSelectDept(dept.id)}
                    aria-pressed={selectedDept === dept.id}
                  >
                    {dept.shortName}
                  </button>
                ))}
              </div>
            </div>

            {filteredItems.length === 0 ? (
              <div className="empty-state" role="status">
                <p style={{ margin: '0 0 10px', fontWeight: 700, color: 'var(--ink-primary)' }}>
                  No illustrative items match your filter.
                </p>
                <p style={{ margin: '0 0 14px', fontSize: '0.88rem' }}>
                  Try a broader term like &ldquo;rice&rdquo;, &ldquo;milk&rdquo;, or reset the filters.
                </p>
                <button type="button" className="btn btn-secondary btn-sm" onClick={handleResetFilters}>
                  <RotateCcw size={14} aria-hidden="true" />
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="catalogue-list" aria-label="Illustrative grocery items">
                {filteredItems.map((item) => {
                  const qty = quantities[item.id] ?? 0;
                  return (
                    <div key={item.id} className="catalogue-row">
                      <div className="catalogue-info">
                        <div className="catalogue-name">{item.name}</div>
                        <div className="catalogue-meta">
                          {getDeptShort(item.department)} · {item.unit} · {item.note}
                        </div>
                      </div>

                      <div className="catalogue-action">
                        <span className="catalogue-price tabular-nums">
                          {formatInr(item.illustrativePriceInr)}
                        </span>

                        {qty === 0 ? (
                          <button
                            type="button"
                            className="btn btn-mint btn-sm"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Add ${item.name} to list`}
                          >
                            <Plus size={14} aria-hidden="true" />
                            Add
                          </button>
                        ) : (
                          <div className="qty-stepper" aria-label={`Quantity for ${item.name}`}>
                            <button
                              type="button"
                              className="qty-btn"
                              onClick={() => onUpdateQty(item.id, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                            >
                              <Minus size={14} aria-hidden="true" />
                            </button>
                            <span className="qty-val tabular-nums" aria-live="polite">
                              {qty}
                            </span>
                            <button
                              type="button"
                              className="qty-btn"
                              onClick={() => onUpdateQty(item.id, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                            >
                              <Plus size={14} aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <aside className="list-panel" aria-labelledby="saved-list-heading">
            <div className="list-panel-head">
              <h3 id="saved-list-heading" className="list-panel-title">
                Your Local List
              </h3>
              <span className="aisle-tag aisle-tag--mint tabular-nums">
                {totalUnits} {totalUnits === 1 ? 'item' : 'items'}
              </span>
            </div>

            {savedEntries.length === 0 ? (
              <div className="empty-state" style={{ marginTop: 14 }}>
                <p style={{ margin: 0, fontWeight: 700, color: 'var(--ink-primary)' }}>
                  Your list is empty
                </p>
                <p style={{ margin: '6px 0 0', fontSize: '0.84rem' }}>
                  Tap &ldquo;Add&rdquo; on any illustrative item or weekly pick to build a local checklist.
                </p>
              </div>
            ) : (
              <>
                <ul className="saved-items" aria-label="Items in your local shopping list">
                  {savedEntries.map(({ item, qty }) => (
                    <li key={item.id} className="saved-item">
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div className="saved-item-name">{item.name}</div>
                        <div className="saved-item-meta tabular-nums">
                          {item.unit} × {qty} · {formatInr(item.illustrativePriceInr * qty)}
                        </div>
                      </div>
                      <div className="qty-stepper">
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Remove one ${item.name}`}
                        >
                          <Minus size={13} aria-hidden="true" />
                        </button>
                        <span className="qty-val tabular-nums">{qty}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Add one more ${item.name}`}
                        >
                          <Plus size={13} aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="list-summary">
                  <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>Illustrative estimate</span>
                  <span className="list-summary-total tabular-nums">{formatInr(illustrativeTotal)}</span>
                </div>

                <p className="list-disclaimer">
                  Demo estimate only. Not a bill, checkout total, or inventory confirmation.
                </p>

                <div className="list-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onSendListToEnquiry(buildPlainTextList())}
                  >
                    <ArrowDownToLine size={16} aria-hidden="true" />
                    Attach to visit enquiry
                  </button>

                  <div className="list-actions-row">
                    <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopyList}>
                      {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                      {copied ? 'Copied' : 'Copy list'}
                    </button>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={onClearList}>
                      <Trash2 size={14} aria-hidden="true" />
                      Clear
                    </button>
                  </div>
                </div>
              </>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
