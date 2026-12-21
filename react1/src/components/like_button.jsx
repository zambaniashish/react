import { useState } from "react"
import "./toggle.css";
const LikeButton = () => {
    const[status,setStatus] = useState(false)
  return (
    <div>
        <button 
            className={`like-btn ${status?"liked":""}`}
            onClick={() => setStatus(prev => !prev)}
        >{status ? "❤️ Liked":"♡ Like"}</button>
    </div>
  )
}

export default LikeButton