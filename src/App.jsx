import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [display, setDisplay] = useState(""); 

  const handleClick = (value) => {
    setInput((prev) => prev + value); 
    setDisplay(value);
  };

  const handleClear = () => {
    setInput("");
    setDisplay("");
  };

  const handleEqual = () => {
    try {
      const result = eval(input);
      setInput(result.toString());
      setDisplay(result.toString()); 
    } catch {
      setInput("");
      setDisplay("Error");
    }
  };

  return (
    <div className="app-container">
      <h2 className="owner-name">CALCULATOR OF MICOLE JUSTINE DAVID - IT3A</h2> 

      <div className="calculator">
        <div className="display">{display || "0"}</div>
        <div className="buttons">
          <button className="number" onClick={() => handleClick("7")}>7</button>
          <button className="number" onClick={() => handleClick("8")}>8</button>
          <button className="number" onClick={() => handleClick("9")}>9</button>
          <button className="operator" onClick={() => handleClick("/")}>÷</button>

          <button className="number" onClick={() => handleClick("4")}>4</button>
          <button className="number" onClick={() => handleClick("5")}>5</button>
          <button className="number" onClick={() => handleClick("6")}>6</button>
          <button className="operator" onClick={() => handleClick("*")}>*</button>

          <button className="number" onClick={() => handleClick("1")}>1</button>
          <button className="number" onClick={() => handleClick("2")}>2</button>
          <button className="number" onClick={() => handleClick("3")}>3</button>
          <button className="operator" onClick={() => handleClick("-")}>-</button>

          <button className="clear" onClick={handleClear}>C</button>
          <button className="number" onClick={() => handleClick("0")}>0</button>
          <button className="equal" onClick={handleEqual}>=</button>
          <button className="operator" onClick={() => handleClick("+")}>+</button>

          <button 
            className="surname" 
            onClick={() => setDisplay("MICOLE JUSTINE DAVID")}
          >
            DAVID
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;