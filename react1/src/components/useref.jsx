import { useRef } from "react"

function Useref() {
    const inputRef = useRef(null)
    const handleFocus = () => {
        inputRef.current.focus()
    }
  return (
    <div>
        <input ref={inputRef} type="text"/>
        <button onClick={handleFocus}>focus</button>

    </div>
  )
}

export default Useref