import Section from '../components/ui/Section';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import PageWrapper from '../components/layout/PageWrapper';
import { siteContent } from '../config/siteContent';
import { Mail, Phone, MapPin, Star, Clock } from 'lucide-react';
import '../styles/Contact.css';

// Import Assets
import g1 from '../assets/gallery_1.png';
import g2 from '../assets/gallery_2.png';
import g3 from '../assets/strawberry.png';

const Contact = () => {
  const { contact } = siteContent;

  return (
    <PageWrapper>
      {/* Editorial Header */}
      <Section className="contact-hero">
        <h1 className="display-large contact-title">
          Let’s Craft Something <br /> <i>Beautiful.</i>
        </h1>
        <p className="subheading">{siteContent.contact.hero.subheading}</p>
      </Section>

      {/* Main Contact Section */}
      <Section className="contact-layout">
        <div className="contact-grid">
          {/* Left Column: Premium Info Panel */}
          <div className="contact-info-panel">
            <div className="contact-header-content">
              <Badge className="badge-star"><Star size={12} fill="currentColor" /> 5-Star Reputation</Badge>
              <h2 className="heading-section">Visit our Atelier</h2>
              <p className="subheading-intro">{contact.supportLine}</p>
            </div>

            <div className="contact-info-list">
              {/* Location */}
              <div className="info-row">
                <div className="icon-box">
                  <MapPin size={22} />
                </div>
                <div className="info-text-content">
                  <strong>Our Location</strong>
                  <p>{contact.address}</p>
                  <a href="#" className="info-action-link">[ Get Directions ]</a>
                </div>
              </div>

              {/* General Inquiries */}
              <div className="info-row">
                <div className="icon-box">
                  <Mail size={22} />
                </div>
                <div className="info-text-content">
                  <strong>General Inquiries</strong>
                  <p>{contact.email}</p>
                  <a href={`mailto:${contact.email}`} className="info-action-link">[ Email Us ]</a>
                </div>
              </div>

              {/* Call Us */}
              <div className="info-row">
                <div className="icon-box">
                  <Phone size={22} />
                </div>
                <div className="info-text-content">
                  <strong>Call Us</strong>
                  <p>{contact.phone}</p>
                  <div className="info-action-links">
                    <a href="#" className="info-action-link">[ Call Now ]</a>
                    <a href="#" className="info-action-link">[ WhatsApp ]</a>
                  </div>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="info-row">
                <div className="icon-box">
                  <Clock size={22} />
                </div>
                <div className="info-text-content">
                  <strong>Operating Hours</strong>
                  <p>{contact.hours}</p>
                </div>
              </div>

              {/* Trust Banner */}
              <div className="contact-trust-banner">
                <div className="trust-item"><span>✅</span> Fresh Cakes</div>
                <div className="trust-item"><span>🚚</span> Fast Delivery</div>
                <div className="trust-item"><span>⭐</span> Trusted by 500+ Customers</div>
              </div>
            </div> {/* End contact-info-list */}

            <div className="contact-map-card">
              <div className="map-card-inner border-box-map">

                <iframe
                  title="Store Location"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(1) sepia(0.2) opacity(0.7)' }}
                  src="https://maps.google.com/maps?q=kanpur&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  allowFullScreen
                  loading="lazy"
                ></iframe>
                <div className="map-marker-overlay">
                  <div className="map-marker-circle">
                     <MapPin size={20} color="var(--color-bg)" fill="currentColor" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form Card */}
          <div className="contact-form-container">
            <div className="contact-form-card">
              <h3>Send a Note</h3>
              <form onSubmit={e => e.preventDefault()}>
                <div className="form-row">
                  <div className="form-group">
                    <label>NAME</label>
                    <input type="text" placeholder="Your full name" required />
                  </div>
                  <div className="form-group">
                    <label>EMAIL ADDRESS</label>
                    <input type="email" placeholder="example@domain.com" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>SUBJECT</label>
                  <select>
                    <option>Wedding Cake Inquiry</option>
                    <option>Birthday Celebration</option>
                    <option>Corporate Gifting</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>MESSAGE</label>
                  <textarea rows="5" placeholder="Tell us about your sweet dream..."></textarea>
                </div>
                <Button type="submit">
                  Send Inquiry <span>&rarr;</span>
                </Button>
                <p className="form-note">* We typically respond within 24 artisanal hours.</p>
              </form>
            </div>
          </div>

        </div>
      </Section>


      {/* Lower Gallery Strip */}
      <Section className="gallery-strip" padding={false}>
        <div className="gallery-row">
          <img src={g1} alt="Bakery Detail" />
          <img src={g2} alt="Macarons" />
          <img src={g3} alt="Freshness" />
          <img src={g1} alt="Artisanal" />
        </div>
      </Section>
    </PageWrapper>
  );
};

export default Contact;
