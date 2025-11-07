import "./CalculatorButton.css";

const CalculatorButton = ({
  label,
  onClick,
  className = "",
  disabled = false,
  ariaLabel,
}) => {
  return (
    <button
      className={`calculator-button ${className}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel || label}
    >
      {label}
    </button>
  );
};

export default CalculatorButton;
