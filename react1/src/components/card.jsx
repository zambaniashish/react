import Header from "./header"

function Card() {
  let isLoggedIn = true
  let count = 1
  return (
    <div>
        {
          isLoggedIn ? (<Header></Header>) : <h5>pls log in first</h5>
        }
        {
          count ? (<h5>cart</h5>) : <h5>cart empty</h5>
        }
        {/* {count && <h5>cart is empty</h5>} */}
    </div>
  )
}

export default Card