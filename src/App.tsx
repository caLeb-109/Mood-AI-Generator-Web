import { HeroSection } from './components/HeroSection';
import { InteractiveForm } from './components/InteractiveForm';
import { MoodBoardGallery } from './components/MoodBoardGallery';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Interactive Form Section */}
      <InteractiveForm />
      
      {/* Gallery Section */}
      <MoodBoardGallery />
      
      {/* Footer */}
      <Footer />
    </div>
  );
}