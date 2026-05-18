import dayjs from "dayjs"
import axios from 'axios'
import { money } from "../utils/Money"

export function DeliveryOptions({ deliveryOptions, cartItem, getCart }) {

  return (
    <div className="delivery-options" >
      <div className="delivery-options-title">
        Choose a delivery option:
      </div>
      {
        deliveryOptions.map((deliveryOption) => {
          async function updateDelivaryOption() {
            await axios.put(`/api/cart-items/${cartItem.productId}`, {
              deliveryOptionId: deliveryOption.id
            })
            await getCart()
          }
          return (
            <div key={deliveryOption.id} className="delivery-option"
              onClick={updateDelivaryOption}>
              <input type="radio"
                checked={deliveryOption.id === cartItem.deliveryOptionId}
                onChange={()=>{}}
                className="delivery-option-input"
                name={`delivery-option-${cartItem.productId}`} />
              <div>
                <div className="delivery-option-date">
                  {dayjs(deliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                </div>
                <div className="delivery-option-price">
                  {
                    deliveryOption.priceCents === 0 ? 'FREE' : `$${money(deliveryOption.priceCents)}`
                  } Shipping
                </div>
              </div>
            </div>
          )
        })
      }

    </div>
  )
}