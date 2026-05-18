import {Routes, Route} from 'react-router'
import './App.css'
import {HomePage} from './Pages/HomePage.jsx';
import { CheckoutPage } from './Pages/CheckoutPage.jsx';
import { OrdersPage } from './Pages/OrdersPage.jsx';
import { TrackingPage } from './Pages/TrackingPage.jsx';
import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {

  const [cart, setCart] = useState([]);

  const getCart= async ()=>{
      const response = await axios.get('/api/cart-items?expand=product');
      setCart(response.data);
    }

  useEffect(()=>{
    getCart();
  },[]);

  let totalQuantity = 0;

  cart.forEach((cartItem)=>{
    totalQuantity += cartItem.quantity;
  })
  
  return (
    <Routes>
      <Route path='/' element={<HomePage  totalQuantity={totalQuantity} getCart={getCart}/>} />
      <Route path='checkout' element={<CheckoutPage cart={cart} totalQuantity={totalQuantity} getCart={getCart} />}/>
      <Route path='orders' element={<OrdersPage totalQuantity={totalQuantity} />} />
      <Route path='tracking' element={<TrackingPage />} />
    </Routes>
    
  )
}

export default App
