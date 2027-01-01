import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, Phone, RotateCcw } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { copyTextToClipboard } from '../utils/format';
import { TitleLockup } from './BrandMark';

interface EnquirySectionProps {
  attachedListNote: string;
}

interface FormState {
  name: string;
  contactMethod: 'phone' | 'email' | 'in-person';
  contactValue: string;
  interest: string;
  visitWindow: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  contactValue?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  contactMethod: 'phone',
  contactValue: '',
  interest: 'Family store visit',
  visitWindow: 'Morning (07:30 – 11:00)',
  notes: '',
};

export function EnquirySection({ attachedListNote }: EnquirySectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [previewSummary, setPreviewSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (attachedListNote) {
      setForm((prev) => ({
        ...prev,
        interest: 'Monthly household bulk list',
        notes: attachedListNote,
      }));
      setPreviewSummary(null);
    }
  }, [attachedListNote]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter a name or alias (at least 2 characters).';
    }
    if (form.contactMethod !== 'in-person') {
      const val = form.contactValue.trim();
      if (!val) {
        next.contactValue = 'Please enter a placeholder phone or email for this local preview.';
      } else if (form.contactMethod === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        next.contactValue = 'Please enter a valid email format (example: demo@example.invalid).';
      } else if (form.contactMethod === 'phone' && val.replace(/\D/g, '').length < 8) {
        next.contactValue = 'Please enter at least 8 digits (use a fictional placeholder number).';
      }
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const lines = [
      `LEO Supermarket — Local Enquiry Preview`,
      `Name / Alias: ${form.name.trim()}`,
      `Preferred Contact: ${form.contactMethod}${form.contactMethod === 'in-person' ? ' (Store Desk)' : ` — ${form.contactValue.trim()}`}`,
      `Enquiry Type: ${form.interest}`,
      `Preferred Window: ${form.visitWindow}`,
      form.notes.trim() ? `\nNotes / Local List:\n${form.notes.trim()}` : '',
      `\nStatus: Demo only — no enquiry has been sent.`,
    ].filter(Boolean);

    setPreviewSummary(lines.join('\n'));
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setPreviewSummary(null);
    setCopied(false);
  };

  const handleCopyPreview = async () => {
    if (!previewSummary) return;
    const ok = await copyTextToClipboard(previewSummary);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section id="enquiry" className="section-block section-alt" aria-labelledby="enquiry-heading">
      <div className="container">
        <TitleLockup eyebrow="LEO Supermarket · Visit or Bulk Enquiry" tone="mint" />
        <h2 id="enquiry-heading" className="section-heading">
          Plan a visit or preview a household bulk enquiry
        </h2>
        <p className="section-lead">
          Use this lightweight local form to preview what a family store visit or monthly grocery list
          enquiry would contain. Do not enter real financial or sensitive personal records.
        </p>

        <div className="enquiry-grid">
          <div className="placeholder-box">
            <span className="aisle-tag aisle-tag--neutral" style={{ alignSelf: 'flex-start' }}>
              Owner Placeholders (Editable in Config)
            </span>

            <div className="placeholder-row">
              <MapPin size={18} aria-hidden="true" style={{ color: 'var(--red-primary)', flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Store Address Placeholder</strong>
                <span>{siteConfig.placeholders.address}</span>
              </div>
            </div>

            <div className="placeholder-row">
              <Phone size={18} aria-hidden="true" style={{ color: 'var(--mint-accent)', flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Phone &amp; WhatsApp</strong>
                <span>{siteConfig.placeholders.phone}</span>
              </div>
            </div>

            <div className="placeholder-row">
              <Mail size={18} aria-hidden="true" style={{ color: 'var(--mint-accent)', flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Enquiry Email</strong>
                <span>{siteConfig.placeholders.email}</span>
              </div>
            </div>

            <p style={{ margin: '6px 0 0', fontSize: '0.84rem', color: 'var(--ink-muted)', lineHeight: 1.55 }}>
              {siteConfig.placeholders.enquiryNotice}
            </p>
          </div>

          <div className="form-card">
            {previewSummary ? (
              <div className="preview-card" role="status" aria-live="polite">
                <span className="aisle-tag aisle-tag--mint">Demo Only — No Enquiry Has Been Sent</span>
                <h3 style={{ margin: '10px 0 0', fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
                  Local enquiry preview ready
                </h3>
                <p style={{ margin: '6px 0 0', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  Copy this summary below or edit your details to test another scenario.
                </p>

                <pre>{previewSummary}</pre>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button type="button" className="btn btn-mint btn-sm" onClick={handleCopyPreview}>
                    {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                    {copied ? 'Summary copied' : 'Copy summary'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setPreviewSummary(null)}
                  >
                    Edit details
                  </button>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={handleReset}>
                    <RotateCcw size={14} aria-hidden="true" />
                    Reset form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Local visit or bulk enquiry form">
                <div className="form-grid form-grid-2">
                  <div className="field">
                    <label htmlFor="enq-name">Name or alias *</label>
                    <input
                      id="enq-name"
                      type="text"
                      placeholder="e.g., Priya (Demo)"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'enq-name-err' : undefined}
                      required
                    />
                    {errors.name && (
                      <p id="enq-name-err" className="field-error">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="enq-method">Preferred contact method</label>
                    <select
                      id="enq-method"
                      value={form.contactMethod}
                      onChange={(e) => {
                        const value = e.target.value as FormState['contactMethod'];
                        setForm((prev) => ({ ...prev, contactMethod: value }));
                        if (errors.contactValue) setErrors((prev) => ({ ...prev, contactValue: undefined }));
                      }}
                    >
                      <option value="phone">Phone (placeholder)</option>
                      <option value="email">Email (placeholder)</option>
                      <option value="in-person">In-person at store desk</option>
                    </select>
                  </div>
                </div>

                {form.contactMethod !== 'in-person' && (
                  <div className="field" style={{ marginTop: 16 }}>
                    <label htmlFor="enq-contact">
                      {form.contactMethod === 'email'
                        ? 'Placeholder email address *'
                        : 'Placeholder phone number *'}
                    </label>
                    <input
                      id="enq-contact"
                      type={form.contactMethod === 'email' ? 'email' : 'tel'}
                      placeholder={
                        form.contactMethod === 'email' ? 'demo@example.invalid' : '00000 00000 (demo)'
                      }
                      value={form.contactValue}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, contactValue: e.target.value }));
                        if (errors.contactValue) setErrors((prev) => ({ ...prev, contactValue: undefined }));
                      }}
                      aria-invalid={Boolean(errors.contactValue)}
                      aria-describedby={errors.contactValue ? 'enq-contact-err' : undefined}
                      required
                    />
                    {errors.contactValue && (
                      <p id="enq-contact-err" className="field-error">
                        {errors.contactValue}
                      </p>
                    )}
                  </div>
                )}

                <div className="form-grid form-grid-2" style={{ marginTop: 16 }}>
                  <div className="field">
                    <label htmlFor="enq-interest">Enquiry type</label>
                    <select
                      id="enq-interest"
                      value={form.interest}
                      onChange={(e) => setForm((prev) => ({ ...prev, interest: e.target.value }))}
                    >
                      <option value="Family store visit">Family store visit</option>
                      <option value="Monthly household bulk list">Monthly household bulk list</option>
                      <option value="Seasonal pack enquiry">Seasonal pack enquiry</option>
                      <option value="General department question">General department question</option>
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="enq-window">Preferred time window</label>
                    <select
                      id="enq-window"
                      value={form.visitWindow}
                      onChange={(e) => setForm((prev) => ({ ...prev, visitWindow: e.target.value }))}
                    >
                      <option value="Morning (07:30 – 11:00)">Morning (07:30 – 11:00)</option>
                      <option value="Midday (11:00 – 16:00)">Midday (11:00 – 16:00)</option>
                      <option value="Evening (16:00 – 20:30)">Evening (16:00 – 20:30)</option>
                    </select>
                  </div>
                </div>

                <div className="field" style={{ marginTop: 16 }}>
                  <label htmlFor="enq-notes">Optional notes or attached shopping list</label>
                  <textarea
                    id="enq-notes"
                    rows={4}
                    placeholder="Add questions about departments, pack sizes, or click 'Attach to visit enquiry' above…"
                    value={form.notes}
                    onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                  />
                </div>

                <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                  <button type="submit" className="btn btn-primary">
                    Preview enquiry locally
                  </button>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={handleReset}>
                    Reset
                  </button>
                  <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                    Local browser preview only — nothing is transmitted.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
