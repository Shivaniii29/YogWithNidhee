import { useState } from 'react';
import { Instagram, Facebook } from 'lucide-react';
import Hero from './components/Hero';
import CountdownBanner from './components/CountdownBanner';
import Benefits from './components/Benefits';
import MeetExpert from './components/MeetExpert';
import PricingPlans from './components/PricingPlans';
import BookingModal from './components/BookingModal';
import WhatsAppButton from './components/WhatsAppButton';
import VideoSwiperSection from './components/VideoSwiper';
import ProgramsSwiperSection from './components/Programs';
// import SimpleReviews from './components/Reviews';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');

  const handlePlanSelect = (planName) => {
    setSelectedPlan(planName);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <CountdownBanner />

      <div className="fixed top-4 right-4 z-50 flex gap-3">
        <a
          href="https://www.instagram.com/yogwithnidhee?igsh=MTVnZHozd3N0d200aA=="
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        >
          <Instagram size={24} />
        </a>
        <a
          href="https://www.facebook.com/share/1aR3iEw7w5/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        >
          <Facebook size={24} />
        </a>
      </div>

      <Hero onRegister={() => handlePlanSelect('Premium')} />
      <Benefits />
      <MeetExpert />
      <PricingPlans onSelectPlan={handlePlanSelect} />
      <ProgramsSwiperSection/>

      <VideoSwiperSection/>
      {/* <SimpleReviews/> */}

      <footer className="bg-gradient-to-r from-teal-900 to-teal-800 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">YogWithNidhee</h3>
          <p className="text-teal-200 mb-6">
            Heal PCOD, Thyroid & Fertility Naturally with Yoga
          </p>

          <div className="flex justify-center gap-6 mb-6">
            <a
              href="https://www.instagram.com/yogwithnidhee?igsh=MTVnZHozd3N0d200aA=="
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-400 transition-colors"
            >
              <Instagram size={28} />
            </a>
            <a
              href="https://www.facebook.com/share/1aR3iEw7w5/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition-colors"
            >
              <Facebook size={28} />
            </a>
          </div>

          <p className="text-sm text-teal-300">
            © 2025 YogWithNidhee. All rights reserved.
          </p>
        </div>
      </footer>

      <WhatsAppButton />

      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedPlan={selectedPlan}
      />

      
    </div>
  );
}

export default App;
