import { Activity, Flame, Crosshair } from 'lucide-react';
import './Programs.css';

const Programs = () => {
  const programs = [
    {
      title: 'Entrenamiento Personal',
      icon: <Crosshair size={40} />,
      desc: 'Planes 1 a 1 adaptados a tus objetivos precisos, con seguimiento constante y ajustes semanales.',
      features: ['Atención 100% enfocada', 'Análisis biomecánico', 'Plan nutricional adaptado']
    },
    {
      title: 'Pérdida de Peso',
      icon: <Flame size={40} />,
      desc: 'Programas de alta intensidad (HIIT) y entrenamiento de fuerza para maximizar la quema de grasa.',
      features: ['Circuitos metabólicos', 'Cardio estructurado', 'Monitoreo de porcentaje graso']
    },
    {
      title: 'Fuerza e Hipertrofia',
      icon: <Activity size={40} />,
      desc: 'Rutinas diseñadas para ganar masa muscular magra y aumentar tu fuerza máxima de forma segura.',
      features: ['Sobrecarga progresiva', 'Técnica avanzada', 'Rutinas divididas']
    }
  ];

  return (
    <section id="programs" className="section programs-section">
      <div className="container">
        <h2 className="section-title">
          NUESTROS <span className="text-stroke">PROGRAMAS</span>
        </h2>
        
        <div className="grid-3 programs-grid">
          {programs.map((program, index) => (
            <div key={index} className="program-card">
              <div className="program-icon-wrapper">
                {program.icon}
              </div>
              <h3 className="program-title">{program.title}</h3>
              <p className="program-desc">{program.desc}</p>
              
              <ul className="program-features">
                {program.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
              
              <a href="#contact" className="program-link">
                Más Info <span className="arrow">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
