import { useState } from "react";

function SampleUseState() {
  const [count, setCount] = useState(0);

  function incremnetCount(e) {
    e.preventDefault();
    setCount((prev) => prev + 1);
  }

  function decrementCount(e) {
    e.preventDefault();
    setCount((prev) => prev - 1);
  }
  return (
    <div className="App" >
      <h4>Sample Use State</h4>
      <button style={{margin:'1rem',}} onClick={(e) => incremnetCount(e)}>+</button>
      {count}
      <button style={{margin:'1rem',}} onClick={(e) => decrementCount(e)}>-</button>
    </div>
  );
}

export default SampleUseState;
