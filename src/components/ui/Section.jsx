const Section = ({ 
  children, 
  className = '', 
  containerClass = '', 
  padding = true,
  ...props 
}) => {
  return (
    <section 
      className={`${padding ? 'section-padding' : ''} ${className}`} 
      {...props}
    >
      <div className={`container ${containerClass}`}>
        {children}
      </div>
    </section>
  );
};

export default Section;
