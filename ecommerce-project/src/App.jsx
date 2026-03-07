import { HomePage } from './Pages/HomePage'
import './App.css'
import { Routes, Route } from 'react-router';
import { CheckoutPage } from './Pages/checkout/checkoutPage';
import { OrdersPage } from './Pages/OrdersPage';
import { TrackingPage } from './Pages/TrackingPage';
function App() {

  return (

    <Routes>
      <Route index element={<HomePage />} />
      // this tell react that when we go to the url path / it's going to display our home page path='/' = it is like index

      <Route path='checkout' element={<CheckoutPage />} />
      <Route path='orders' element={<OrdersPage />} />
      <Route path='tracking' element={<TrackingPage />} />


    </Routes>

  )
}

export default App
