import Section from '../components/ui/Section';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import PageWrapper from '../components/layout/PageWrapper';
import { siteContent } from '../config/siteContent';
import '../styles/Collections.css';

// Import Assets
import weddingImg from '../assets/wedding_cake.png';
import birthdayImg from '../assets/birthday_cake.png';
import cupcakesImg from '../assets/cupcakes.png';
import pastriesImg from '../assets/pastries.png';
import cookiesImg from '../assets/cookies.png';

const Collections = () => {
  const { collections } = siteContent;

  const flavorTags = [
    "Madagascar Vanilla", "70% Cacao Ganache", "Sicilian Pistachio", "Wild Raspberry", "Spiced Chai", "Lemon Curd"
  ];

  const dailyBakes = [
    {
      image: cupcakesImg,
      title: "Signature Cupcakes",
      description: "Light, airy sponges with infused buttercreams."
    },
    {
      image: pastriesImg,
      title: "Hand-Laminated Pastries",
      description: "Traditional French techniques, baked fresh at 6 AM."
    },
    {
      image: cookiesImg,
      title: "Artisan Cookies",
      description: "Brown butter foundations with premium inclusions."
    }
  ];

  return (
    <PageWrapper>
      {/* Intro Section */}
      <Section className="collections-intro">
        <div className="grid-2 intro-grid">
          <div>
            <Badge>{collections.intro.label}</Badge>
            <h1 className="heading-section">{collections.intro.heading}</h1>
            <p className="subheading">{collections.intro.subheading}</p>
          </div>
          <div className="intro-tags flex-center">
            <Badge className="outline">Artisanal</Badge>
            <Badge className="outline">Freshly Baked</Badge>
          </div>
        </div>
      </Section>

      {/* Featured Collection Grid */}
      <Section padding={false}>
        <div className="featured-collection-grid">
          <Card 
            variant="overlay"
            image={weddingImg}
            title="Wedding Specials"
            description="Bespoke tiered masterpieces featuring intricate hand-piped lace and organic floral sculptures designed for your forever."
            ctaText="Explore Wedding Gallery"
            to="/contact"
            className="large-card"
          />
          <Card 
            variant="simple"
            image={birthdayImg}
            title="Designer Birthdays"
            description="Whimsical and sophisticated custom-made treats tailored to reflect the unique personality of the celebrant."
            ctaText="Custom Inquiry"
            to="/contact"
            className="medium-card"
          />
        </div>
      </Section>

      {/* Flavor Tags Row */}
      <Section className="flavor-row" padding={false}>
        <div className="flavor-container">
          <div className="flavor-scroll">
            {flavorTags.map(tag => (
              <span key={tag} className="flavor-pill">{tag}</span>
            ))}
          </div>
        </div>
      </Section>

      {/* Daily Treats Section */}
      <Section className="daily-treats">
        <div className="section-header-row">
          <div>
            <h2 className="heading-section">Daily Treats</h2>
            <p className="subheading">The morning essential: cupcakes, pastries, and fresh bakes.</p>
          </div>
          <Button to="/contact" variant="text">View All Daily Bakes</Button>
        </div>
        <div className="daily-grid">
          {dailyBakes.map((bake, i) => (
            <Card 
              key={i}
              variant="simple"
              image={bake.image}
              title={bake.title}
              description={bake.description}
            />
          ))}
        </div>
      </Section>

      {/* Newsletter Section */}
      <Section className="newsletter-section" padding={false}>
        <div className="newsletter-box">
          <h2 className="heading-section">{collections.subscription.heading}</h2>
          <p className="subheading">{collections.subscription.subheading}</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Your email address" required />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </Section>
    </PageWrapper>
  );
};

export default Collections;
