import { BrowserRouter,Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import NonVeg from "./pages/NonVeg";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import Cart from './pages/Cart';
import Login from "./pages/Login";
import Veg from "./pages/Veg";
import Navbar from "./components/Navbar";
import Desserts from "./pages/Desserts";
import Beverages from "./pages/Beverages";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Checkout from "./pages/Checkout";


function App() {
  return (
    <BrowserRouter>
       <Navbar/>
        <ToastContainer />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/veg" element={<Veg/>} />
        <Route path="/nonveg" element={<NonVeg/>} />
        <Route path="/desserts" element={<Desserts/>} />
        <Route path="/beverages" element={<Beverages/>} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/checkout" element={<Checkout/>}/>
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="*" element={<NotFound/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;