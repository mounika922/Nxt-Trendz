// Write your code here
import './index.css'
import CartContext from '../../context/CartContext'
import PaymentPopup from '../PaymentPopup'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const total = cartList.reduce(
        (acc, each) => acc + parseInt(each.price) * each.quantity,
        0,
      )
      return (
        <div>
          <h1>
            Order Total: <span>Rs {total}</span>
          </h1>
          <p>{cartList.length} Items in cart</p>
          <PaymentPopup />
        </div>
      )
    }}
  </CartContext.Consumer>
)
export default CartSummary
