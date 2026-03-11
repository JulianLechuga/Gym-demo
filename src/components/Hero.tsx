import { ChevronRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-subtitle text-accent">Entrenamiento de Alto Rendimiento</span>
          <h1 className="hero-title">
            FORJA TU <br />
            <span className="text-stroke">MEJOR</span> VERSIÓN
          </h1>
          <p className="hero-description">
            Descubre tu verdadero potencial con planes de entrenamiento personalizados y 
            filosofía basada en resultados reales. No excusas, solo progreso.
          </p>
          <div className="hero-btns">
            <a href="#contact" className="btn">
              Empieza a Entrenar <ChevronRight size={20} />
            </a>
            <a href="#programs" className="btn btn-outline">
              Ver Programas
            </a>
          </div>
        </div>
        
        <div className="hero-stats">
          <div className="stat-card">
            <h3>10+</h3>
            <p>Años de Experiencia</p>
          </div>
          <div className="stat-card">
            <h3>500+</h3>
            <p>Clientes Satisfechos</p>
          </div>
          <div className="stat-card">
            <h3>100%</h3>
            <p>Compromiso</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
