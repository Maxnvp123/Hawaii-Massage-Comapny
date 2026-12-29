import { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Pricing } from './components/Pricing';
import { ContactHours } from './components/ContactHours';
import { Footer } from './components/Footer';
import { getHawaiiStatus } from './utils/hawaiiHours';

export function App() {
  const [activePricingTab, setActivePricingTab] = useState('chair');
  const [highlightedItemId, setHighlightedItemId] = useState(null);
  const [hawaiiStatus, setHawaiiStatus] = useState(() => getHawaiiStatus());
  const highlightTimerRef = useRef(null);

  // Refresh Hawaii Standard Time open/closed status every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setHawaiiStatus(getHawaiiStatus());
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) {
        clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const handleSelectPopularPackage = (tabId, itemId) => {
    setActivePricingTab(tabId);
    setHighlightedItemId(itemId);

    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (highlightTimerRef.current) {
      clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = setTimeout(() => {
      setHighlightedItemId(null);
    }, 2600);
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-[#FAF8F5] text-[#1F2924]">
      <Navbar />
      <main className="flex-1">
        <Hero
          hawaiiStatus={hawaiiStatus}
          onSelectPopularPackage={handleSelectPopularPackage}
        />
        <About />
        <Services onSelectPricingTab={setActivePricingTab} />
        <Pricing
          activeTab={activePricingTab}
          setActiveTab={setActivePricingTab}
          highlightedItemId={highlightedItemId}
        />
        <ContactHours hawaiiStatus={hawaiiStatus} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
