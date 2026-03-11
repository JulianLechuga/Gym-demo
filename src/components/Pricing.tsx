import { Check } from 'lucide-react';
import './Pricing.css';

const Pricing = () => {
  const plans = [
    {
      name: 'BÁSICO',
      price: '39€',
      period: '/mes',
      features: [
        'Acceso libre al gimnasio',
        'Vestuarios y taquillas',
        '1 clase grupal semanal',
        'App de seguimiento básico'
      ],
      recommended: false
    },
    {
      name: 'PRO',
      price: '69€',
      period: '/mes',
      features: [
        'Acceso libre 24/7',
        'Clases grupales ilimitadas',
        'Plan de entrenamiento mensual',
        'Evaluación corporal trimestral',
        'App de seguimiento pro'
      ],
      recommended: true
    },
    {
      name: 'ELITE',
      price: '149€',
      period: '/mes',
      features: [
        'Todo lo incluido en PRO',
        '4 Sesiones con Entrenador Personal',
        'Plan Nutricional Personalizado',
        'Seguimiento semanal',
        'Toalla y servicio de lavandería'
      ],
      recommended: false
    }
  ];

  return (
    <section id="pricing" className="section pricing-section">
      <div className="container">
        <h2 className="section-title">
          PLANES Y <span className="text-stroke">TARIFAS</span>
        </h2>
        
        <div className="grid-3 pricing-grid">
          {plans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.recommended ? 'recommended' : ''}`}>
              {plan.recommended && <div className="recommended-badge">Más Popular</div>}
              
              <h3 className="plan-name">{plan.name}</h3>
              <div className="plan-price-container">
                <span className="plan-price">{plan.price}</span>
                <span className="plan-period">{plan.period}</span>
              </div>
              
              <ul className="plan-features">
                {plan.features.map((feature, i) => (
                  <li key={i}>
                    <Check className="check-icon text-accent" size={20} />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <a href="#contact" className={`btn ${plan.recommended ? '' : 'btn-outline'} w-100`}>
                Elegir Plan
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
