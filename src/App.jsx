import { useState } from "react";
import "./App.css";

function App() {
  let [value, setValue] = useState("0");
  let calculate = () => {
    try {
      setValue(
        parseFloat(
          eval(value.replace(/\b0+(\d+)/g, "$1")).toFixed(4),
        ).toString(),
      );
    } catch {
      setValue("error");
    }
  };

  const append = (val) => {
    setValue((prev) => {
      if (
        (prev === "0" && val === "+") ||
        val === "-" ||
        val === "*" ||
        val=== "/"
      ) {
        return prev + val;
      }
      if (prev === "0") {
        return val;
      }

      return prev + val;
    });
  };

  const deleteLast = ()=>{
    setValue(value.slice(0, -1));
  }

  return (
    <>
      <div className="main">
        <input type="text" className="screen" value={value} readOnly />
        <div className="button">
          <div className="number">
            <div className="N-btn" onClick={() => append("1")}>
              1
            </div>
            <div className="N-btn" onClick={() => append("2")}>
              2
            </div>
            <div className="N-btn" onClick={() => append("3")}>
              3
            </div>
            <div className="N-btn" onClick={() => append("4")}>
              4
            </div>
            <div className="N-btn" onClick={() => append("5")}>
              5
            </div>
            <div className="N-btn" onClick={() => append("6")}>
              6
            </div>
            <div className="N-btn" onClick={() => append("7")}>
              7
            </div>
            <div className="N-btn" onClick={() => append("8")}>
              8
            </div>
            <div className="N-btn" onClick={() => append("9")}>
              9
            </div>
            <div className="N-btn N-btn-0 " onClick={() => append("0")}>
              0
            </div>
            <div className="N-btn" onClick={() => append(".")}>
              .
            </div>
          </div>
          <div className="operation">
            <div className="O-btn C-btn" onClick={() => setValue("0")}>
              C
            </div>
            <div className="O-btn" onClick={deleteLast}>⌫</div>
            <div className="O-btn" onClick={() => append("+")}>
              +
            </div>
            <div className="O-btn" onClick={() => append("-")}>
              -
            </div>
            <div className="O-btn" onClick={() => append("*")}>
              *
            </div>
            <div className="O-btn" onClick={() => append("/")}>
              /
            </div>
            <div className="O-btn E-btn" onClick={calculate}>
              =
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
