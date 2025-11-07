import CalculatorButton from "../CalculatorButton/CalculatorButton";
import "./ButtonGrid.css";

const ButtonGrid = ({
  onMemoryClear,
  onMemoryRecall,
  onMemoryAdd,
  onMemorySubtract,
  onPercentage,
  onSquareRoot,
  onSquare,
  onReciprocal,
  onClearEntry,
  onClear,
  onDigit,
  onDecimal,
  onOperator,
  onEquals,
  onToggleSign,
  memory,
}) => {
  return (
    <div className="button-grid">
      <div className="memory-buttons">
        <CalculatorButton
          label="MC"
          onClick={onMemoryClear}
          className="memory-btn"
          ariaLabel="Memory Clear"
        />
        <CalculatorButton
          label="MR"
          onClick={onMemoryRecall}
          className="memory-btn"
          disabled={memory === 0}
          ariaLabel="Memory Recall"
        />
        <CalculatorButton
          label="M+"
          onClick={onMemoryAdd}
          className="memory-btn"
          ariaLabel="Memory Add"
        />
        <CalculatorButton
          label="M-"
          onClick={onMemorySubtract}
          className="memory-btn"
          ariaLabel="Memory Subtract"
        />
        <CalculatorButton
          label="MS"
          onClick={onMemoryAdd}
          className="memory-btn"
          ariaLabel="Memory Store"
        />
      </div>

      <div className="function-buttons">
        <CalculatorButton
          label="%"
          onClick={onPercentage}
          className="function-btn"
          ariaLabel="Percentage"
        />
        <CalculatorButton
          label="√"
          onClick={onSquareRoot}
          className="function-btn"
          ariaLabel="Square Root"
        />
        <CalculatorButton
          label="x²"
          onClick={onSquare}
          className="function-btn"
          ariaLabel="Square"
        />
        <CalculatorButton
          label="1/x"
          onClick={onReciprocal}
          className="function-btn"
          ariaLabel="Reciprocal"
        />
        <CalculatorButton
          label="CE"
          onClick={onClearEntry}
          className="function-btn"
          ariaLabel="Clear Entry"
        />
        <CalculatorButton
          label="C"
          onClick={onClear}
          className="function-btn"
          ariaLabel="Clear"
        />
      </div>

      <div className="number-pad">
        <CalculatorButton
          label="7"
          onClick={() => onDigit(7)}
          className="number-btn"
        />
        <CalculatorButton
          label="8"
          onClick={() => onDigit(8)}
          className="number-btn"
        />
        <CalculatorButton
          label="9"
          onClick={() => onDigit(9)}
          className="number-btn"
        />
        <CalculatorButton
          label="÷"
          onClick={() => onOperator("÷")}
          className="operator-btn"
        />

        <CalculatorButton
          label="4"
          onClick={() => onDigit(4)}
          className="number-btn"
        />
        <CalculatorButton
          label="5"
          onClick={() => onDigit(5)}
          className="number-btn"
        />
        <CalculatorButton
          label="6"
          onClick={() => onDigit(6)}
          className="number-btn"
        />
        <CalculatorButton
          label="×"
          onClick={() => onOperator("×")}
          className="operator-btn"
        />

        <CalculatorButton
          label="1"
          onClick={() => onDigit(1)}
          className="number-btn"
        />
        <CalculatorButton
          label="2"
          onClick={() => onDigit(2)}
          className="number-btn"
        />
        <CalculatorButton
          label="3"
          onClick={() => onDigit(3)}
          className="number-btn"
        />
        <CalculatorButton
          label="-"
          onClick={() => onOperator("-")}
          className="operator-btn"
        />

        <CalculatorButton
          label="±"
          onClick={onToggleSign}
          className="number-btn"
        />
        <CalculatorButton
          label="0"
          onClick={() => onDigit(0)}
          className="number-btn"
        />
        <CalculatorButton
          label="."
          onClick={onDecimal}
          className="number-btn"
        />
        <CalculatorButton
          label="+"
          onClick={() => onOperator("+")}
          className="operator-btn"
        />

        <CalculatorButton label="=" onClick={onEquals} className="equals-btn" />
      </div>
    </div>
  );
};

export default ButtonGrid;
