import { Facebook, Instagram, Twitter, Youtube, Dumbbell } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          
          <div className="footer-brand">
            <a href="#home" className="logo">
              <Dumbbell className="logo-icon text-accent" size={32} />
              <span>TITAN<span className="text-accent">FIT</span></span>
            </a>
            <p className="footer-desc">
              El mejor gimnasio en Madrid para transformar tu cuerpo y alcanzar tus metas. 
              Instalaciones premium, entrenadores certificados y resultados garantizados.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
              <a href="#" aria-label="YouTube"><Youtube size={20} /></a>
            </div>
          </div>
          
          <div className="footer-links">
            <h3>Enlaces Rápidos</h3>
            <ul>
              <li><a href="#home">Inicio</a></li>
              <li><a href="#programs">Programas</a></li>
              <li><a href="#trainer">Entrenador</a></li>
              <li><a href="#pricing">Tarifas</a></li>
              <li><a href="#contact">Contacto</a></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h3>Programas</h3>
            <ul>
              <li><a href="#programs">Entrenamiento Personal</a></li>
              <li><a href="#programs">Pérdida de Peso</a></li>
              <li><a href="#programs">Fuerza e Hipertrofia</a></li>
              <li><a href="#programs">Nutrición Deportiva</a></li>
              <li><a href="#programs">Rehabilitación</a></li>
            </ul>
          </div>
          
          <div className="footer-newsletter">
            <h3>Newsletter</h3>
            <p>Suscríbete para recibir consejos de entrenamiento y ofertas exclusivas.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Tu Email" required />
              <button type="submit" className="btn">Suscribirse</button>
            </form>
          </div>
          
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Titan Fit. Todos los derechos reservados.</p>
          <div className="footer-legal">
            <a href="#">Política de Privacidad</a>
            <a href="#">Términos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
