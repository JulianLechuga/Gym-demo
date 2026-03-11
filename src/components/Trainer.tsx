import { Award, Users, CheckCircle } from 'lucide-react';
import './Trainer.css';

const Trainer = () => {
  return (
    <section id="trainer" className="section trainer-section">
      <div className="container">
        <div className="trainer-grid">
          <div className="trainer-image-container">
            {/* Using a high quality Unsplash image of a personal trainer */}
            <img 
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop" 
              alt="Entrenador Personal" 
              className="trainer-image"
            />
            <div className="experience-badge">
              <span className="years">10+</span>
              <span className="text">Años de<br/>Experiencia</span>
            </div>
          </div>
          
          <div className="trainer-content">
            <span className="trainer-subtitle text-accent">Tu Entrenador</span>
            <h2 className="section-title section-title-left">
              CONOCE A <span className="text-stroke">CARLOS</span> TITAN
            </h2>
            
            <p className="trainer-bio">
              "Mi filosofía es simple: no existen atajos para el éxito. El trabajo duro, la consistencia y un plan estructurado son la única manera de transformar tu cuerpo y tu mente."
            </p>
            <p className="trainer-bio-secondary">
              Especialista en recomposición corporal y entrenamiento de fuerza con más de una década transformando vidas. Certificado en nutrición deportiva y biomecánica avanzada.
            </p>
            
            <div className="trainer-stats">
              <div className="t-stat">
                <Award className="t-icon text-accent" size={32} />
                <div>
                  <h4>Certificado</h4>
                  <p>NASM, ACSM</p>
                </div>
              </div>
              <div className="t-stat">
                <Users className="t-icon text-accent" size={32} />
                <div>
                  <h4>Clientes</h4>
                  <p>Más de 500 transformados</p>
                </div>
              </div>
              <div className="t-stat">
                <CheckCircle className="t-icon text-accent" size={32} />
                <div>
                  <h4>Especialidad</h4>
                  <p>Hipertrofia y Fuerza</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Trainer;
