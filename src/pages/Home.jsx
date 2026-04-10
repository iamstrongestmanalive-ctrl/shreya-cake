import Section from '../components/ui/Section';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import PageWrapper from '../components/layout/PageWrapper';
import { siteContent } from '../config/siteContent';
import { ChefHat, Utensils, Leaf, ArrowLeft, ArrowRight } from 'lucide-react';
import '../styles/Home.css';

// Import Assets
import heroImg from '../assets/hero_cake_v2.png';
import anniversaryImg from '../assets/anniversary_cake.jpg';
import oreoImg from '../assets/oreo_cake.jpg';
import chocolateImg from '../assets/chocolate_cake.jpg';
import minecraftImg from '../assets/minecraft_cake.jpg';
import founderImg from '../assets/founder.png';

const Home = () => {
  const { home } = siteContent;

  return (
    <PageWrapper>
      {/* Hero Section - Clean Absolute Layering */}
      <section className="hero-section">
        {/* Layer 1: Background Image */}
        <img 
          src={heroImg} 
          alt="Premium Artisanal Cake" 
          className="hero-bg-image" 
        />
        
        {/* Layer 2: Soft Gradient Overlay */}
        <div className="hero-overlay"></div>
        
        {/* Layer 3: Main Content */}
        <div className="container hero-content-container">
          <Badge className="badge-hero">{home.hero.badge}</Badge>
          <h1 className="display-large hero-title">
            <i>Handcrafted</i> <br /> Sweetness
          </h1>
          <p className="subheading hero-subtitle">{home.hero.subheading}</p>

          <div className="hero-actions">
            <Button to="/collections" variant="primary" className="hero-btn-primary">
              {home.hero.ctaPrimary}
            </Button>
            <Button to="/about" variant="secondary" className="hero-btn-secondary">
              {home.hero.ctaSecondary}
            </Button>
          </div>
        </div>
      </section>


      {/* Celebration Section - High Contrast Editorial */}
      <Section className="celebration">
        <div className="celebration-header-row">
          <div className="celebration-title-group">
            <h2 className="heading-section">{home.celebration.heading}</h2>
            <p className="subheading">{home.celebration.subheading}</p>
          </div>
          <div className="celebration-controls">
            <button className="arrow-btn" aria-label="Previous"><ArrowLeft size={20} /></button>
            <button className="arrow-btn" aria-label="Next"><ArrowRight size={20} /></button>
          </div>
        </div>
        <div className="celebration-grid grid-4">
          <Card 
            variant="overlay"
            image={anniversaryImg}
            title="Golden Milestone"
            description="A romantic anniversary tier with sculpted hearts and gold accents."
            ctaText="Order Anniversary"
            to="/contact"
          />
          <Card 
            variant="overlay"
            image={minecraftImg}
            title="The Gamer’s Cake"
            description="Bespoke Minecraft-themed birthday cake for the ultimate adventure."
            ctaText="Order Birthday"
            to="/contact"
          />
          <Card 
            variant="overlay"
            image={oreoImg}
            title="Oreo Enchantment"
            description="Decadent cookies-and-cream layers topped with golden Oreos."
            ctaText="View Flavors"
            to="/collections"
          />
          <Card 
            variant="overlay"
            image={chocolateImg}
            title="Chocolate Truffle"
            description="Rich dark chocolate ganache piped to artisanal perfection."
            ctaText="Customize Cake"
            to="/contact"
          />
        </div>
      </Section>

      {/* Signature Collections - Flavor Palette */}
      <section className="signature-section section-padding">
        <div className="container">
          <header className="signature-header">
            <span className="signature-label">{home.signature.label}</span>
            <h2 className="signature-title">{home.signature.heading}</h2>
          </header>
          <div className="signature-grid">
            <Card 
              variant="icon"
              icon={<ChefHat size={32} />}
              title="Dark Belgian Chocolate"
              description="Rich 70% cacao paired with smooth espresso buttercream and sea salt caramel."
              tags={["Rich", "Decadent"]}
            />
            <Card 
              variant="icon"
              icon={<Utensils size={32} />}
              title="Summer Strawberry"
              description="Freshly macerated wild strawberries layered with light-as-air vanilla chiffon."
              tags={["Fresh", "Seasonal"]}
            />
            <Card 
              variant="icon"
              icon={<Leaf size={32} />}
              title="Tropical Pineapple"
              description="Zesty caramelized pineapples balanced by toasted coconut and lime zest."
              tags={["Zesty", "Tropical"]}
            />
          </div>
        </div>
      </section>

      {/* Founder Story - The Atelier Story */}
      <Section className="founder-section">
        <div className="founder-grid grid-2">
          <div className="founder-image-wrapper">
            <img src={founderImg} alt={home.founder.name} className="founder-image" />
          </div>
          <div className="founder-content">
            <Badge>A Hello from Shreya</Badge>
            <h2 className="display-medium">“{home.founder.quote}”</h2>
            <p className="subheading">{home.founder.bio}</p>
            <div className="founder-signature">
              <div className="sig-line"></div>
              <div>
                <strong>{home.founder.name}</strong>
                <p className="badge" style={{ marginBottom: 0 }}>{home.founder.title}</p>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </PageWrapper>
  );
};

export default Home;
