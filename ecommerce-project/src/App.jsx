import { HomePage } from './Pages/HomePage'
import './App.css'
import { Routes, Route } from 'react-router';
function App() {

  return (

    <Routes>
      <Route index element={<HomePage />} />
      // this tell react that when we go to the url path / it's going to display our home page path='/' = it is like index

      <Route path='checkout' element={<div> test checkout page</div>} />


    </Routes>

  )
}

export default App
