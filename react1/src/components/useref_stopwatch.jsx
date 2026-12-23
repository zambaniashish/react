import { useRef, useState } from "react"

function UseRef2_Stopwatch() {
    const [sec,setSec] = useState(0);
    
    const timerIdRef = useRef(null)

    const startTimer = () =>{
        if(timerIdRef.current !== null) return
        timerIdRef.current = setInterval(()=>{
            setSec((s) => s+1)
        },1000)
    }

    const stopTimer = () => {
        clearInterval(timerIdRef.current)
        timerIdRef.current = null
    }
  return (
    <div>
        <h2>Timer: {sec}</h2>
        <button onClick={startTimer}>Start</button>
        <button onClick={stopTimer}>Stop</button>
    </div>
  )
}

export default UseRef2_Stopwatch