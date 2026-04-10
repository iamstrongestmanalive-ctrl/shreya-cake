import '../../styles/Card.css';
import Button from './Button';

const Card = ({ 
  variant = 'feature', 
  image, 
  title, 
  description, 
  ctaText, 
  to, 
  tags = [], 
  icon,
  className = '' 
}) => {
  if (variant === 'simple') {
    return (
      <div className={`card card-simple ${className}`}>
        {image && <div className="card-image-wrapper"><img src={image} alt={title} /></div>}
        <div className="card-content">
          <h3>{title}</h3>
          <p>{description}</p>
          {ctaText && <Button to={to} variant="text">{ctaText}</Button>}
        </div>
      </div>
    );
  }

  if (variant === 'overlay') {
    return (
      <div className={`card card-overlay ${className}`} style={{ backgroundImage: `url(${image})` }}>
        <div className="card-overlay-content">
          <h3>{title}</h3>
          <p>{description}</p>
          {ctaText && <Button to={to} variant="text" style={{ color: 'white' }}>{ctaText}</Button>}
        </div>
      </div>
    );
  }

  if (variant === 'icon') {
    return (
      <div className={`card card-icon ${className}`}>
        {icon && <div className="card-icon-area">{icon}</div>}
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="card-tags">
          {tags.map(tag => <span key={tag} className="tag-pill">{tag}</span>)}
        </div>
      </div>
    );
  }

  return (
    <div className={`card card-feature ${className}`}>
      {image && <div className="card-image-wrapper"><img src={image} alt={title} /></div>}
      <div className="card-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default Card;
