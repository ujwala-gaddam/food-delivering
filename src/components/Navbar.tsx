import { Link } from "react-router-dom";
import {
  FaHamburger,
  FaSearch,
  FaShoppingCart,
  FaUserCircle,
  FaBars,
} from "react-icons/fa";
import { CartContext } from "../contextapi/CartContext";
import { useContext } from "react";

function Navbar() {
  const { cart } = useContext(CartContext);


  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-3xl font-extrabold text-orange-600"
        >
          <FaHamburger className="text-4xl" />
          FoodieHub
        </Link>

        {/* Navigation */}
        <ul className="hidden lg:flex items-center gap-8 font-extrabold text-orange-600">

          <li>
            <Link to="/" className="hover:text-green-600 transition">
              Home
            </Link>
          </li>

          <li>
            <Link to="/veg" className="hover:text-green-600 transition">
              Veg
            </Link>
          </li>

          <li>
            <Link to="/nonveg" className="hover:text-green-600 transition">
              Non Veg
            </Link>
          </li>

          <li>
            <Link to="/desserts" className="hover:text-green-600 transition">
              Desserts
            </Link>
          </li>

          <li>
            <Link to="/beverages" className="hover:text-green-600 transition">
              Beverages
            </Link>
          </li>

        </ul>

        {/* Search */}
    <div className="hidden md:flex items-center  bg-orange-300 rounded-full border border-orange-100 overflow-hidden bg-orange shadow-md">

    <input
    type="text"
    placeholder="Search food..."
    className="w-72 px-5 h-12 outline-none"/>

  <button className="w-14 h-12 flex items-center justify-center bg-orange-500 text-white hover:bg-orange-600">
    <FaSearch />
  </button>

</div>
        {/* Right Side */}
        <div className="flex items-center gap-6">

          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex items-center gap-2 text-xl hover:text-orange-600 transition"
          >
            <FaShoppingCart />

            <span className="hidden md:block">
              Cart
            </span>

            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs h-5 w-5 rounded-full flex items-center justify-center">
              {cart.length}
            </span>

          </Link>

          {/* Login */}
          <Link
            to="/login"
            className="hidden md:flex items-center gap-2 border border-orange-500 text-orange-500 px-4 py-2 rounded-full hover:bg-orange-500 hover:text-white transition"
          >
            <FaUserCircle />
            Login
          </Link>

          {/* Register */}
          <Link
            to="/register"
            className="hidden md:flex items-center gap-2 bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition"
          >
            <FaUserCircle />
            Register
          </Link>

          {/* Mobile Menu */}
          <button className="lg:hidden text-2xl text-orange-600">
            <FaBars />
          </button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;