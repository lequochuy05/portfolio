const Button = ({ name, isBeam = false, containerClass = '', href, type = 'button', ...props }) => {
  const content = (
    <>
      {isBeam && (
        <span className="relative flex h-3 w-3" aria-hidden="true">
          <span className="btn-ping"></span>
          <span className="btn-ping_dot"></span>
        </span>
      )}
      <span>{name}</span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={`btn ${containerClass}`} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={`btn ${containerClass}`} {...props}>
      {content}
    </button>
  );
};

export default Button;
