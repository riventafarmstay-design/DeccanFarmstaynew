import {useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {AccommodationSection} from './components/AccommodationSection';
import {BookingSection} from './components/BookingSection';
import {ExperiencesSection} from './components/ExperiencesSection';
import {FacilitiesSection} from './components/FacilitiesSection';
import {FaqSection} from './components/FaqSection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {Hero} from './components/Hero';
import {JournalSection} from './components/JournalSection';
import {LocationSection} from './components/LocationSection';
import {Navbar} from './components/Navbar';
import {WhyChooseSection} from './components/WhyChooseSection';

export default function App() {
  const [preferredSpace, setPreferredSpace] = useState('');

  const handleSelectSpaceForBooking = (spaceName: string) => {
    setPreferredSpace(spaceName);
    const target = document.getElementById('booking');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <AccommodationSection onSelectSpaceForBooking={handleSelectSpaceForBooking} />
        <ExperiencesSection />
        <FacilitiesSection />
        <GallerySection />
        <WhyChooseSection />
        <JournalSection />
        <FaqSection />
        <BookingSection
          preferredSpace={preferredSpace}
          onClearPreferredSpace={() => setPreferredSpace('')}
        />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
}
