import { formatDisplayValue } from "../../utils/calculatorOperations";
import "./Display.css";

const Display = ({ currentValue, memory, operation, previousValue }) => {
  const displayValue = formatDisplayValue(currentValue);

  return (
    <div className="display-section">
      <div className="memory-indicator">{memory !== 0 && "M"}</div>
      <div className="operation-display">
        {previousValue !== null && `${previousValue} ${operation || ""}`}
      </div>
      <div className="display" role="status" aria-live="polite">
        {displayValue}
      </div>
    </div>
  );
};

export default Display;
