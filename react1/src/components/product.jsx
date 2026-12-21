
const Product = (props) => {
  return (
    <div>
        <h2>{props.name}</h2>
        <h3>{props.price}</h3>
        {props.stock>0 ? <h3>{props.stock}</h3>: <h3>stock empty</h3>}
    </div>
  )
}

export default Product