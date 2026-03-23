import axios from 'axios';
import { HomePage } from './Pages/Home/HomePage'
import './App.css'
import { Routes, Route } from 'react-router';
import { CheckoutPage } from './Pages/checkout/checkoutPage';
import { OrdersPage } from './Pages/orders/OrdersPage';
import { TrackingPage } from './Pages/TrackingPage';
import { NotFoundPage } from './Pages/NotFoundPage';
import { useEffect, useState } from 'react';

window.axios = axios;


function App() {

  const [cart, setCart] = useState([]);
  const loadCart = async () => {
    const response = await axios.get("/api/cart-items?expand=product");
    setCart(response.data)

  }
  useEffect(() => {
    loadCart();
  }, [])

  return (

    <Routes>
      <Route index element={<HomePage cart={cart} loadCart={loadCart} />} />
      // this tell react that when we go to the url path / it's going to display our home page path='/' = it is like index

      <Route path='checkout' element={<CheckoutPage cart={cart} loadCart={loadCart} />} />
      <Route path='orders' element={<OrdersPage cart={cart} loadCart={loadCart} />} />
      <Route path='tracking/:orderId/:productId' element={<TrackingPage cart={cart} />} />
      <Route path='*' element={<NotFoundPage />} />


    </Routes>

  )
}

export default App
