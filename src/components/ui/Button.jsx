import '../../styles/Button.css';
import { Link } from 'react-router-dom';

const Button = ({ children, to, variant = 'primary', className = '', ...props }) => {
  const baseClass = `btn btn-${variant} ${className}`;

  if (to) {
    if (to.startsWith('http')) {
      return (
        <a href={to} target="_blank" rel="noopener noreferrer" className={baseClass} {...props}>
          {children}
        </a>
      );
    }
    return (
      <Link to={to} className={baseClass} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={baseClass} {...props}>
      {children}
    </button>
  );
};

export default Button;
