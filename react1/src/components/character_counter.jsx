import { useState } from "react"


const CharCounter = () => {
    const [text,countChar] = useState("")
    function count(e){
        countChar(e.target.value)
    }
  return (
    <div>
        <textarea value={text} name="" id="" onChange={count}></textarea>
        {/* <input value={text} type="text" onChange={count} /> */}
        <p>{text.length}</p>
    </div>
  )
  
}

export default CharCounter