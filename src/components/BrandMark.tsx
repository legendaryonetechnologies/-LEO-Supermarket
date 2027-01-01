import { siteConfig } from '../config/siteConfig';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  inverted?: boolean;
}

export function BrandMark({ size = 'md', showSubtitle = false, inverted = false }: BrandMarkProps) {
  const emblemClass =
    size === 'sm'
      ? 'brand-emblem brand-emblem--sm'
      : size === 'lg'
        ? 'brand-emblem brand-emblem--lg'
        : 'brand-emblem';

  return (
    <span className="brand-lockup">
      <span className={emblemClass} aria-hidden="true">
        <img src={siteConfig.logo.src} alt="" width={48} height={48} />
      </span>
      <span className="brand-text">
        <span className="brand-name" style={inverted ? { color: '#FBF7F0' } : undefined}>
          {siteConfig.brandName}
        </span>
        {showSubtitle && (
          <span className="brand-sub" style={inverted ? { color: '#C8C0B3' } : undefined}>
            {siteConfig.businessVertical}
          </span>
        )}
      </span>
    </span>
  );
}

interface TitleLockupProps {
  eyebrow: string;
  tone?: 'red' | 'mint';
}

export function TitleLockup({ eyebrow, tone = 'red' }: TitleLockupProps) {
  return (
    <div className="section-title-lockup">
      <span className="brand-emblem brand-emblem--sm" aria-hidden="true">
        <img src={siteConfig.logo.src} alt="" width={28} height={28} />
      </span>
      <span className={tone === 'mint' ? 'section-eyebrow section-eyebrow--mint' : 'section-eyebrow'}>
        {eyebrow}
      </span>
    </div>
  );
}
