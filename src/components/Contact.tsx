import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-grid">
          
          <div className="contact-info">
            <h2 className="section-title section-title-left">
              PONTE EN <span className="text-stroke">CONTACTO</span>
            </h2>
            <p className="contact-desc">
              ¿Listo para dar el primer paso? Visítanos, llámanos o envíanos un mensaje. 
              Estamos aquí para ayudarte a alcanzar tus metas.
            </p>
            
            <div className="info-items">
              <div className="info-item">
                <div className="info-icon">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4>Ubicación</h4>
                  <p>Calle Ficticia 123, 28001 Madrid, España</p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">
                  <Phone size={24} />
                </div>
                <div>
                  <h4>Teléfono</h4>
                  <p>+34 912 345 678</p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">
                  <Mail size={24} />
                </div>
                <div>
                  <h4>Email</h4>
                  <p>info@titangym.es</p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">
                  <Clock size={24} />
                </div>
                <div>
                  <h4>Horario</h4>
                  <p>Lunes - Viernes: 6:00 - 23:00</p>
                  <p>Sábados - Domingos: 8:00 - 20:00</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact-form-container">
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <h3>Envíanos un Mensaje</h3>
              
              <div className="form-group">
                <input type="text" placeholder="Tu Nombre" required />
              </div>
              
              <div className="form-group">
                <input type="email" placeholder="Tu Email" required />
              </div>
              
              <div className="form-group">
                <select required defaultValue="">
                  <option value="" disabled>Selecciona un programa</option>
                  <option value="personal">Entrenamiento Personal</option>
                  <option value="fuerza">Fuerza e Hipertrofia</option>
                  <option value="peso">Pérdida de Peso</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
              
              <div className="form-group">
                <textarea placeholder="Tu Mensaje" rows={4} required></textarea>
              </div>
              
              <button type="submit" className="btn w-100">
                Enviar Mensaje
              </button>
            </form>
          </div>
          
        </div>
        
        <div className="map-container">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d194348.13981297607!2d-3.819619176465451!3d40.43786976046294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd422997800a3c81%3A0xc436dec1618c2269!2sMadrid%2C%20Espa%C3%B1a!5e0!3m2!1ses!2sus!4v1709493121345!5m2!1ses!2sus" 
            width="100%" 
            height="400" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Gimnasio en Madrid"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
