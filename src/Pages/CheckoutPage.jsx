import './CheckoutPage.css';
import './CheckoutHeader.css';
import { Link } from 'react-router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { CheckoutHeader } from './CheckoutHeader';
import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary';


export function CheckoutPage({ cart, totalQuantity, getCart }) {

  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState([]);

  useEffect(() => {

    const getCheckoutPageData = async ()=>{
      const response1 = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime');
      setDeliveryOptions(response1.data);
      const response2 = await axios.get('/api/payment-summary');
      setPaymentSummary(response2.data);
    }
    getCheckoutPageData();

  }, [cart])



  return (
    <>

      <title>Checkout</title>

      <CheckoutHeader totalQuantity={totalQuantity}/>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          
          <OrderSummary deliveryOptions={deliveryOptions} cart={cart} getCart={getCart} />

          <PaymentSummary paymentSummary={paymentSummary} getCart={getCart} />

        </div>
      </div>
    </>
  )
}