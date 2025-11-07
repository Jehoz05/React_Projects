import "./HistoryPanel.css";

const HistoryPanel = ({
  history,
  memory,
  onClearHistory,
  onClearHistoryItem,
  onUseHistoryItem,
}) => {
  const handleUseResult = (result) => {
    if (onUseHistoryItem && typeof result === "number") {
      onUseHistoryItem(result);
    }
  };

  return (
    <div className="history-panel">
      <div className="history-header">
        <h3>History</h3>
        <div className="history-actions">
          <span className="history-count">
            {history.length} {history.length === 1 ? "item" : "items"}
          </span>
          {history.length > 0 && (
            <button
              className="clear-history-btn"
              onClick={onClearHistory}
              aria-label="Clear all history"
              title="Clear all history"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      <div className="history-list">
        {history.length === 0 ? (
          <div className="empty-history">
            <div className="empty-icon">📝</div>
            <p>No calculations yet</p>
            <small>Your calculation history will appear here</small>
          </div>
        ) : (
          history
            .slice(-10)
            .reverse()
            .map((item) => (
              <div key={item.id} className="history-item">
                <div className="history-item-header">
                  <span className="history-timestamp">{item.timestamp}</span>
                  <button
                    className="delete-history-item"
                    onClick={() => onClearHistoryItem(item.id)}
                    aria-label={`Delete calculation: ${item.expression}`}
                    title="Delete this calculation"
                  >
                    ×
                  </button>
                </div>
                <div
                  className="history-expression"
                  onClick={() => handleUseResult(item.result)}
                  title="Click to use this result"
                >
                  {item.expression}
                </div>
                <div
                  className="history-result"
                  onClick={() => handleUseResult(item.result)}
                  title="Click to use this result"
                >
                  = {item.result}
                </div>
              </div>
            ))
        )}
      </div>

      <div className="memory-display">
        <div className="memory-header">
          <strong>Memory</strong>
          <span className="memory-value">{memory}</span>
        </div>
      </div>
    </div>
  );
};

export default HistoryPanel;
