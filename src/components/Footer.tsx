import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-3xl font-bold text-orange-500">
            🍔 FoodieHub
          </h2>

          <p className="mt-4 text-gray-400 leading-7">
            Delicious Veg & Non-Veg meals delivered fresh and hot to your
            doorstep. Fast delivery, quality food, and unforgettable taste.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3">
            <li>
              <Link to="/" className="hover:text-orange-400">
                Home
              </Link>
            </li>

            <li>
              <Link to="/veg" className="hover:text-orange-400">
                Veg Menu
              </Link>
            </li>

            <li>
              <Link to="/nonveg" className="hover:text-orange-400">
                Non Veg Menu
              </Link>
            </li>

            <li>
              <Link to="/cart" className="hover:text-orange-400">
                Cart
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-white text-xl font-semibold mb-4">
            Categories
          </h3>

          <ul className="space-y-3">
            <li>🥗 Veg Meals</li>
            <li>🍗 Non Veg Meals</li>
            <li>🥤 Beverages</li>
            <li>🍰 Desserts</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white text-xl font-semibold mb-4">
            Contact
          </h3>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <FaPhone className="text-orange-500" />
              <span>+91 8522896934</span>
            </div>

            <div className="flex items-center gap-3">
              <FaEnvelope className="text-orange-500" />
              <span>support@foodiehub.com</span>
            </div>

            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-orange-500" />
              <span>Hyderabad, India</span>
            </div>

          </div>

          <div className="flex gap-5 mt-6 text-2xl">
            <FaFacebook className="hover:text-orange-500 cursor-pointer" />
            <FaInstagram className="hover:text-orange-500 cursor-pointer" />
            <FaTwitter className="hover:text-orange-500 cursor-pointer" />
          </div>
        </div>

      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-500">
        © {new Date().getFullYear()} FoodieHub. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;