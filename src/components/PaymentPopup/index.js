import {useState, useContext} from 'react'
import Popup from 'reactjs-popup'
import CartContext from '../../context/CartContext'
import 'reactjs-popup/dist/index.css'

const PaymentPopup = () => {
  const [paymentMethod, setPaymentMethod] = useState('')
  const [orderPlaced, setOrderPlaced] = useState(false)

  const {cartList} = useContext(CartContext)

  const totalPrice = cartList.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  )

  const confirmOrder = () => {
    if (paymentMethod === 'COD') {
      setOrderPlaced(true)
    }
  }

  return (
    <Popup modal trigger={<button type="button">Checkout</button>}>
      {close => (
        <div className="payment-popup">
          <h2>Payment Method</h2>

          <label>
            <input type="radio" disabled /> Card
          </label>
          <label>
            <input type="radio" disabled /> Net Banking
          </label>
          <label>
            <input type="radio" disabled /> UPI
          </label>
          <label>
            <input type="radio" disabled /> Wallet
          </label>

          <label>
            <input
              type="radio"
              value="COD"
              onChange={e => setPaymentMethod(e.target.value)}
            />
            Cash on Delivery
          </label>

          <hr />

          <p>Items: {cartList.length}</p>
          <p>Total Price: ₹{totalPrice}</p>

          {orderPlaced && <p>Your order has been placed successfully</p>}

          <button
            type="button"
            disabled={paymentMethod !== 'COD'}
            onClick={confirmOrder}
          >
            Confirm Order
          </button>

          <button type="button" onClick={close}>
            Close
          </button>
        </div>
      )}
    </Popup>
  )
}

export default PaymentPopup
