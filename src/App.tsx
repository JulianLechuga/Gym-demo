import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Programs from './components/Programs';
import Trainer from './components/Trainer';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  // Update document title and meta tags for SEO
  useEffect(() => {
    document.title = "Titan Fit | Gimnasio en Madrid | Entrenador Personal";
    
    // Add meta description if it doesn't exist
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', 'El mejor gimnasio en Madrid. Entrenamiento personal, pérdida de peso, fuerza e hipertrofia. Transforma tu cuerpo con nuestros entrenadores certificados.');
  }, []);

  return (
    <div className="App">
      <Navbar />
      <main className="main-content">
        <Hero />
        <Programs />
        <Trainer />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
