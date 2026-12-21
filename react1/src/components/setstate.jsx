import { useState } from "react"
function SetState() {

    const [count,setCount] = useState(0)
    function increase() {
    setCount(count + 1);
  }
  function decrease() {
    setCount(count - 1);
  }
  function reset() {
    setCount(0);
  }
  return (
    <div>
        <h2>{count}</h2>
        <button onClick={increase}>+</button>
        <button onClick={reset}>reset</button>
        <button onClick={decrease}>-</button>
        
    </div>
  )
}

export default SetState