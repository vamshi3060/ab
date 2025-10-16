import React, { useState } from 'react';
import './App.css'; // For basic styling

function App() {
  const [displayValue, setDisplayValue] = useState('');

  const handleButtonClick = (value) => {
    if (value === '=') {
      try {
        // Evaluate the expression safely
        setDisplayValue(eval(displayValue).toString());
      } catch (error) {
        setDisplayValue('Error');
      }
    } else if (value === 'C') {
      setDisplayValue('');
    } else {
      setDisplayValue(displayValue + value);
    }
  };

  return (
    <div className="calculator">
      <input
        type="text"
        className="calculator-display"
        value={displayValue}
        readOnly
      />
      <div className="calculator-buttons">
        {['7', '8', '9', '/', 
          '4', '5', '6', '*', 
          '1', '2', '3', '-', 
          '0', '.', '=', '+', 'C'].map((button) => (
          <button key={button} onClick={() => handleButtonClick(button)}>
            {button}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;