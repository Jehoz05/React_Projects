import { useCallback } from "react";
import { useCalculator } from "../../hooks/useCalculator";
import Display from "../Display/Display";
import ButtonGrid from "../ButtonGrid/ButtonGrid";
import HistoryPanel from "../HistoryPanel/HistoryPanel";
import "./Calculator.css";

const Calculator = () => {
  const {
    currentValue,
    previousValue,
    operation,
    memory,
    history,
    clear,
    clearEntry,
    addDigit,
    addDecimal,
    setOperator,
    executeCalculation,
    memoryAdd,
    memorySubtract,
    memoryRecall,
    memoryClear,
    percentage,
    square,
    squareRoot,
    reciprocal,
    toggleSign,
    clearHistory,
    clearHistoryItem,
  } = useCalculator();

  const useHistoryResult = useCallback((result) => {
    setCurrentValue(String(result));
  }, []);

  return (
    <div className="calculator-container">
      <div className="calculator">
        <Display
          currentValue={currentValue}
          memory={memory}
          operation={operation}
          previousValue={previousValue}
        />

        <div className="calculator-main">
          <ButtonGrid
            onMemoryClear={memoryClear}
            onMemoryRecall={memoryRecall}
            onMemoryAdd={memoryAdd}
            onMemorySubtract={memorySubtract}
            onPercentage={percentage}
            onSquareRoot={squareRoot}
            onSquare={square}
            onReciprocal={reciprocal}
            onClearEntry={clearEntry}
            onClear={clear}
            onDigit={addDigit}
            onDecimal={addDecimal}
            onOperator={setOperator}
            onEquals={executeCalculation}
            onToggleSign={toggleSign}
            memory={memory}
          />

          <HistoryPanel
            history={history}
            memory={memory}
            onClearHistory={clearHistory}
            onClearHistoryItem={clearHistoryItem}
            onUseHistoryItem={useHistoryResult}
          />
        </div>
      </div>
    </div>
  );
};

export default Calculator;
