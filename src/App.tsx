import { useMemo, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import type { DepartmentId } from './config/siteConfig';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { DepartmentsSection } from './components/DepartmentsSection';
import { WeeklyPicksSection } from './components/WeeklyPicksSection';
import { AmenitiesSection } from './components/AmenitiesSection';
import { ShoppingListSection } from './components/ShoppingListSection';
import { EnquirySection } from './components/EnquirySection';
import { HoursFaqSection } from './components/HoursFaqSection';
import { Footer } from './components/Footer';

export function App() {
  const [selectedDept, setSelectedDept] = useState<'all' | DepartmentId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [attachedListNote, setAttachedListNote] = useState('');

  const totalListItems = useMemo(
    () => Object.values(quantities).reduce((sum, count) => sum + count, 0),
    [quantities]
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setQuantities((prev) => {
      const next = (prev[itemId] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: next };
    });
  };

  const handleAddItem = (itemId: string) => {
    handleUpdateQty(itemId, 1);
  };

  const handleClearList = () => {
    setQuantities({});
  };

  const handleSearchJump = (query: string) => {
    setSelectedDept('all');
    setSearchQuery(query);
    scrollToSection('shopping-list');
  };

  const handleSelectDepartmentJump = (dept: DepartmentId) => {
    setSelectedDept(dept);
    setSearchQuery('');
    scrollToSection('shopping-list');
  };

  const handleSendListToEnquiry = (summaryText: string) => {
    setAttachedListNote(summaryText);
    scrollToSection('enquiry');
  };

  return (
    <div className="has-mobile-cta-pad">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header totalListItems={totalListItems} />

      <main id="main-content">
        <HeroSection
          onSearchJump={handleSearchJump}
          onSelectDepartmentJump={handleSelectDepartmentJump}
        />

        <DepartmentsSection onBrowseDepartmentInList={handleSelectDepartmentJump} />

        <WeeklyPicksSection quantities={quantities} onAddItem={handleAddItem} />

        <AmenitiesSection />

        <ShoppingListSection
          selectedDept={selectedDept}
          searchQuery={searchQuery}
          quantities={quantities}
          onSelectDept={setSelectedDept}
          onSearchChange={setSearchQuery}
          onUpdateQty={handleUpdateQty}
          onClearList={handleClearList}
          onSendListToEnquiry={handleSendListToEnquiry}
        />

        <EnquirySection attachedListNote={attachedListNote} />

        <HoursFaqSection />
      </main>

      <Footer />

      <div className="mobile-sticky-cta" aria-label="Quick mobile actions">
        <a href="#shopping-list" className="btn btn-mint btn-sm" style={{ flex: 1 }}>
          <ShoppingBag size={15} aria-hidden="true" />
          List ({totalListItems})
        </a>
        <a href="#enquiry" className="btn btn-primary btn-sm" style={{ flex: 1 }}>
          Plan a visit
        </a>
      </div>
    </div>
  );
}

export default App;
