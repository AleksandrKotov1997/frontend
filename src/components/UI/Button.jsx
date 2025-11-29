const Button = ({ text, onClick, className, type, icon }) => {
  return (
    <button onClick={onClick} className={className} type={type}>
      {icon && <img src={icon} alt="icon" className="button-icon" />}
      {text}
    </button>
  );
};

export default Button;
