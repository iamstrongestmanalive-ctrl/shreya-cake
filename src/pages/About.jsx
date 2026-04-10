import Section from '../components/ui/Section';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import PageWrapper from '../components/layout/PageWrapper';
import { siteContent } from '../config/siteContent';
import { Leaf, Award, Zap } from 'lucide-react';
import '../styles/About.css';

// Import Assets
import aboutIntroImg from '../assets/about_intro.png';
import storyBannerImg from '../assets/story_banner.png';

const About = () => {
  const { about } = siteContent;

  const journeyFeatures = [
    {
      icon: <Leaf />,
      title: "Premium Ingredients",
      description: "We source only the finest Madagascar vanilla, Belgian chocolate, and locally produced organic dairy to ensure a rich, authentic flavor profile."
    },
    {
      icon: <Zap />,
      title: "Bespoke Mastery",
      description: "Shreya’s journey began with a single customized cake. Today, she leads a team dedicated to bringing your wildest dessert dreams to life."
    },
    {
      icon: <Award />,
      title: "Small Batch Focus",
      description: "Unlike commercial bakeries, we work in small batches. Every cake is made-to-order to guarantee peak freshness and structural perfection."
    }
  ];

  const ingredientsPills = [
    "Organic Flour", "Hand-Picked Berries", "Pure Dairy", "Artisan Cacao", "Zero Preservatives"
  ];

  return (
    <PageWrapper>
      {/* Intro Split Section */}
      <Section className="about-intro">
        <div className="grid-2 about-intro-grid">
          <div className="about-text">
            <Badge>{about.intro.label}</Badge>
            <h1 className="heading-section">{about.intro.heading}</h1>
            <p className="subheading">{about.intro.subheading}</p>
            <div className="about-cta-row">
              <Button to="/collections">Bespoke Designs</Button>
              <Button to="/contact" variant="secondary">Made to Order</Button>
            </div>
          </div>
          <div className="about-image-column">
            <div className="portrait-wrapper">
              <img src={aboutIntroImg} alt="Bakery Process" className="about-portrait" />
              <div className="about-quote-card">
                <p>“Quality is the ingredient you can taste in every crumb.”</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* The Shreya Journey */}
      <Section className="journey-section">
        <div className="section-header centered">
          <h2 className="heading-section">The Shreya Journey</h2>
          <div className="header-accent"></div>
        </div>
        <div className="journey-grid">
          {journeyFeatures.map((feature, i) => (
            <Card 
              key={i}
              variant="icon"
              icon={<div className="feature-icon">{feature.icon}</div>}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Section>

      {/* Story Banner Section */}
      <Section padding={false}>
        <div className="story-banner" style={{ backgroundImage: `url(${storyBannerImg})` }}>
          <div className="story-banner-content">
            <h2 className="display-medium">{about.banner.heading}</h2>
            <p className="subheading">{about.banner.subheading}</p>
            <Button to="/collections" variant="text" style={{ color: 'white' }}>Discover Our Collections</Button>
          </div>
        </div>
      </Section>

      {/* Ingredients Section */}
      <Section className="ingredients-section">
        <div className="section-header centered">
          <h2 className="heading-section">The Ingredients of our Success</h2>
        </div>
        <div className="ingredients-pills">
          {ingredientsPills.map(tag => (
            <span key={tag} className="ingredient-tag">{tag}</span>
          ))}
        </div>
      </Section>
    </PageWrapper>
  );
};

export default About;
