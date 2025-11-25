import Hero from './components/Hero';
import Features from './components/Features';
import Security from './components/Security';
import Industries from './components/Industries';
import Benefits from './components/Benefits';
import Demo from './components/Demo';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Features />
      <Security />
      <Industries />
      <Benefits />
      <Demo />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
