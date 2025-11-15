import React, { useState } from "react";
import "./Calculator.css";

function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleEqual = () => {
    try {
      // eslint-disable-next-line no-eval
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  const handleDelete = () => {
    setInput(input.slice(0, -1));
  };

  return (
    <div className="calculator">
      <input
        type="text"
        value={input}
        readOnly
        placeholder="0"
        className="display"
      />

      <div className="buttons">
        <button onClick={handleClear} className="btn clear">
          C
        </button>
        <button onClick={handleDelete} className="btn del">
          ⌫
        </button>
        <button onClick={() => handleClick("%")} className="btn operator">
          %
        </button>
        <button onClick={() => handleClick("/")} className="btn operator">
          ÷
        </button>

        <button onClick={() => handleClick("7")} className="btn">
          7
        </button>
        <button onClick={() => handleClick("8")} className="btn">
          8
        </button>
        <button onClick={() => handleClick("9")} className="btn">
          9
        </button>
        <button onClick={() => handleClick("*")} className="btn operator">
          ×
        </button>

        <button onClick={() => handleClick("4")} className="btn">
          4
        </button>
        <button onClick={() => handleClick("5")} className="btn">
          5
        </button>
        <button onClick={() => handleClick("6")} className="btn">
          6
        </button>
        <button onClick={() => handleClick("-")} className="btn operator">
          −
        </button>

        <button onClick={() => handleClick("1")} className="btn">
          1
        </button>
        <button onClick={() => handleClick("2")} className="btn">
          2
        </button>
        <button onClick={() => handleClick("3")} className="btn">
          3
        </button>
        <button onClick={() => handleClick("+")} className="btn operator">
          +
        </button>

        <button onClick={() => handleClick("0")} className="btn zero">
          0
        </button>
        <button onClick={() => handleClick(".")} className="btn">
          .
        </button>
        <button onClick={handleEqual} className="btn equal">
          =
        </button>
      </div>
    </div>
  );
}

export default Calculator;

