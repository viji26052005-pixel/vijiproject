
import React from 'react';

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import AllProduct from './components/AllProduct';
import AllCustomer from './components/Allcustomer';
import AllOrder from './components/Allorder';
import CustomerAddForm from './components/Customeraddform';
import Addproduct from './components/Addproduct';
import Login from './components/Login';
import Signup from './components/Signup';
import Productdetails from './components/productdetails';
import Cart from './components/Cart';
import GeminiChat from './components/GeminiChat';

function Layout() {

  const location = useLocation();

  const hideNavbar =
    location.pathname === '/' ||
    location.pathname === '/signup';

 return (
  <>
    {!hideNavbar && <Navbar />}

    <Routes>
      {/* Your existing routes */}

      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/allproduct" element={<AllProduct />} />
      <Route path="/addproduct" element={<Addproduct />} />
      <Route path="/allcustomer" element={<AllCustomer />} />
      <Route path="/allorder" element={<AllOrder />} />
      <Route path="/addcustomer" element={<CustomerAddForm />} />
      <Route path="/product/:id" element={<Productdetails />} />
      <Route path="/cart" element={<Cart />} />

    </Routes>

    {/* Floating Gemini Sidebar */}
    {!hideNavbar && <GeminiChat />}

  </>
);
}
function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;
