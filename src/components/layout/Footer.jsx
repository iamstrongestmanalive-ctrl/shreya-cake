import { Link } from 'react-router-dom';
import { siteContent } from '../../config/siteContent';
import '../../styles/Footer.css';

const Footer = () => {
  const { brand, navigation, contact } = siteContent;

  return (
    <footer className="footer section-padding">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">{brand.name}</Link>
          <p className="footer-tagline">{brand.tagline}</p>
          <p className="copyright">© 2026 {brand.name}. All rights reserved.</p>
        </div>

        <div className="footer-links-group">
          <h4>Explore</h4>
          {navigation.map((link) => (
            <Link key={link.path} to={link.path}>{link.name}</Link>
          ))}
        </div>

        <div className="footer-links-group">
          <h4>Connect</h4>
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={contact.pinterest} target="_blank" rel="noopener noreferrer">Pinterest</a>
          <a href={contact.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
        </div>

        <div className="footer-contact">
          <h4>Visit our Atelier</h4>
          <p>{contact.address}</p>
          <div className="contact-details">
            <p className="footer-phone">{contact.phone}</p>
            <p className="footer-email">{contact.email}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
