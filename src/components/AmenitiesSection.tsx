import { STORE_AMENITIES } from '../data/catalogue';
import { TitleLockup } from './BrandMark';

export function AmenitiesSection() {
  return (
    <section id="amenities" className="section-block section-mint" aria-labelledby="amenities-heading">
      <div className="container">
        <TitleLockup eyebrow="LEO Supermarket · Store Amenities" tone="mint" />
        <h2 id="amenities-heading" className="section-heading">
          Designed around comfortable neighbourhood shopping
        </h2>
        <p className="section-lead">
          Practical layout features represented in this fictional store concept to make weekly family
          restocking calmer and quicker. Confirm exact facilities with the store owner before launch.
        </p>

        <div className="amenities-grid">
          {STORE_AMENITIES.map((amenity) => (
            <div key={amenity.code} className="amenity-item">
              <div className="amenity-code tabular-nums">{amenity.code}</div>
              <h3 className="amenity-title">{amenity.title}</h3>
              <p className="amenity-desc">{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
