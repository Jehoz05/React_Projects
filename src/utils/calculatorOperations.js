export const performCalculation = (firstValue, secondValue, operation) => {
  switch (operation) {
    case "+":
      return firstValue + secondValue;
    case "-":
      return firstValue - secondValue;
    case "×":
      return firstValue * secondValue;
    case "÷":
      return secondValue !== 0 ? firstValue / secondValue : "Error";
    default:
      return secondValue;
  }
};

export const formatDisplayValue = (value) => {
  if (value === "Error") return value;

  const num = parseFloat(value);
  if (isNaN(num)) return "0";

  if (String(value).length > 12) {
    return num.toExponential(6);
  }

  return value;
};

export const formatHistoryEntry = (
  firstValue,
  secondValue,
  operation,
  result
) => {
  return {
    id: Date.now() + Math.random(),
    expression: `${firstValue} ${operation} ${secondValue}`,
    result: result,
    timestamp: new Date().toLocaleTimeString(),
  };
};
