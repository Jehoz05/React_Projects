import { useState, useCallback } from "react";
import { performCalculation } from "../utils/calculatorOperations";

export const useCalculator = () => {
  const [currentValue, setCurrentValue] = useState("0");
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [memory, setMemory] = useState(0);
  const [history, setHistory] = useState([]);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const clear = useCallback(() => {
    setCurrentValue("0");
    setPreviousValue(null);
    setOperation(null);
  }, []);

  const clearEntry = useCallback(() => {
    setCurrentValue("0");
  }, []);

  const addDigit = useCallback((digit) => {
    setCurrentValue((prev) => {
      if (prev === "Error") return String(digit);
      return prev === "0" ? String(digit) : prev + String(digit);
    });
  }, []);

  const addDecimal = useCallback(() => {
    setCurrentValue((prev) => {
      if (prev === "Error") return "0.";
      return prev.includes(".") ? prev : prev + ".";
    });
  }, []);

  const setOperator = useCallback(
    (newOperation) => {
      if (currentValue === "Error") return;

      if (previousValue === null) {
        setPreviousValue(parseFloat(currentValue));
        setCurrentValue("0");
        setOperation(newOperation);
      } else if (operation) {
        const result = performCalculation(
          previousValue,
          parseFloat(currentValue),
          operation
        );

        if (result !== "Error") {
          setHistory((prev) => [
            ...prev,
            {
              id: Date.now(),
              expression: `${previousValue} ${operation} ${currentValue}`,
              result: result,
              timestamp: new Date().toLocaleTimeString(),
            },
          ]);
        }

        setPreviousValue(result);
        setCurrentValue("0");
        setOperation(newOperation);
      } else {
        setOperation(newOperation);
      }
    },
    [currentValue, previousValue, operation]
  );

  const executeCalculation = useCallback(() => {
    if (operation && previousValue !== null) {
      const result = performCalculation(
        previousValue,
        parseFloat(currentValue),
        operation
      );

      if (result !== "Error") {
        setHistory((prev) => [
          ...prev,
          {
            id: Date.now(),
            expression: `${previousValue} ${operation} ${currentValue}`,
            result: result,
            timestamp: new Date().toLocaleTimeString(),
          },
        ]);
      }

      setCurrentValue(String(result));
      setPreviousValue(null);
      setOperation(null);
    }
  }, [previousValue, currentValue, operation]);

  const memoryAdd = useCallback(() => {
    const currentNum = parseFloat(currentValue);
    if (!isNaN(currentNum)) {
      setMemory((prev) => prev + currentNum);
    }
  }, [currentValue]);

  const memorySubtract = useCallback(() => {
    const currentNum = parseFloat(currentValue);
    if (!isNaN(currentNum)) {
      setMemory((prev) => prev - currentNum);
    }
  }, [currentValue]);

  const memoryRecall = useCallback(() => {
    setCurrentValue(String(memory));
  }, [memory]);

  const memoryClear = useCallback(() => {
    setMemory(0);
  }, []);

  const percentage = useCallback(() => {
    const value = parseFloat(currentValue);
    if (!isNaN(value)) {
      setCurrentValue(String(value / 100));
    }
  }, [currentValue]);

  const square = useCallback(() => {
    const value = parseFloat(currentValue);
    if (!isNaN(value)) {
      const result = value * value;
      setCurrentValue(String(result));
      setHistory((prev) => [
        ...prev,
        {
          id: Date.now(),
          expression: `${value}²`,
          result: result,
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    }
  }, [currentValue]);

  const squareRoot = useCallback(() => {
    const value = parseFloat(currentValue);
    if (!isNaN(value)) {
      if (value >= 0) {
        const result = Math.sqrt(value);
        setCurrentValue(String(result));
        setHistory((prev) => [
          ...prev,
          {
            id: Date.now(),
            expression: `√${value}`,
            result: result,
            timestamp: new Date().toLocaleTimeString(),
          },
        ]);
      } else {
        setCurrentValue("Error");
      }
    }
  }, [currentValue]);

  const reciprocal = useCallback(() => {
    const value = parseFloat(currentValue);
    if (!isNaN(value)) {
      if (value !== 0) {
        const result = 1 / value;
        setCurrentValue(String(result));
        setHistory((prev) => [
          ...prev,
          {
            id: Date.now(),
            expression: `1/${value}`,
            result: result,
            timestamp: new Date().toLocaleTimeString(),
          },
        ]);
      } else {
        setCurrentValue("Error");
      }
    }
  }, [currentValue]);

  const toggleSign = useCallback(() => {
    setCurrentValue((prev) => {
      if (prev === "Error") return "0";
      const value = parseFloat(prev);
      return String(-value);
    });
  }, []);

  const clearHistoryItem = useCallback((id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return {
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
  };
};
