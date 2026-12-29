import { useEffect, useState } from "react"

function UseEffect() {
    const [count,setCount] = useState(0)
    useEffect(()=>{
        alert(`count: ${count}`)

        return () =>{
            alert("count displayed")
        }
    },[count])

    function counting(){
        setCount(count+1)
    }
  return (
    <div>
        <h3>{count}</h3>
        <button onClick={counting}>click</button>
    </div>
  )
}

export default UseEffect