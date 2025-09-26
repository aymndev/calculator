
// import styles from './App.module.css'
import { useState } from "react";
import "./styles/styles.css";

function App() {
  // const [state,dispatch]=useReducer(reducer)
  const [input, setInput] = useState('');

  const handleClick = (value) => {
    setInput((prev) => prev + value)

  };
  const clearinput = () => {
    setInput("")
  };
  const calculater=()=>{
    try{
      setInput(eval(input).toString());

    }catch{
      setInput("Eror")

    }
    
  }


  return (
    <div className='calculator-grid'>
      <div className='output'>

        <div className='previous-operand'></div>
        <div className='current-operand'>
          <input
            className="my_Input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="0"
          />

        </div>

      </div>
      <button  onClick={clearinput}>AC</button>

      <button onClick={() => handleClick("/")}>/</button>

      <button onClick={() => handleClick("1")}>1</button>
      <button onClick={() => handleClick("2")}>2</button>
      <button onClick={() => handleClick("3")}>3</button>
      <button onClick={() => handleClick("*")}>*</button>

      <button onClick={() => handleClick("4")}>4</button>
      <button onClick={() => handleClick("5")}>5</button>
      <button onClick={() => handleClick("6")}>6</button>
      <button onClick={() => handleClick("+")}>+</button>

      <button onClick={() => handleClick("7")}>7</button>
      <button onClick={() => handleClick("8")}>8</button>
      <button onClick={() => handleClick("9")}>9</button>
      <button onClick={() => handleClick("-")}>-</button>

      <button onClick={() => handleClick(".")}>.</button>
      <button onClick={() => handleClick("0")}>0</button>
      <button className='span-two' onClick={calculater}>=</button>



    </div>

  )
}

export default App
