import { useContext } from "react";
import { toast } from "react-toastify";
import type { Product } from "../interfaces/Product";
import { CartContext } from "../contextapi/CartContext";

function Beverages() {
  const { addToCart } = useContext(CartContext);

  const beverageItems: Product[] = [
    { id: 301, name: "Mango Lassi", price: 89, imageurl: "https://loremflickr.com/400/300/mango,lassi", description: "Chilled Sweet Mango Yogurt Drink" },
    { id: 302, name: "Masala Chai", price: 49, imageurl: "https://loremflickr.com/400/300/chai,tea", description: "Spiced Indian Tea" },
    { id: 303, name: "Cold Coffee", price: 99, imageurl: "https://loremflickr.com/400/300/iced,coffee", description: "Chilled Creamy Cold Coffee" },
    { id: 304, name: "Fresh Lime Soda", price: 59, imageurl: "https://loremflickr.com/400/300/lime,soda", description: "Refreshing Lime Soda" },
    { id: 305, name: "Buttermilk (Chaas)", price: 39, imageurl: "https://loremflickr.com/400/300/buttermilk,drink", description: "Spiced Indian Buttermilk" },
    { id: 306, name: "Orange Juice", price: 79, imageurl: "https://loremflickr.com/400/300/orange,juice", description: "Freshly Squeezed Orange Juice" },
    { id: 307, name: "Iced Tea", price: 69, imageurl: "https://loremflickr.com/400/300/iced,tea", description: "Chilled Refreshing Iced Tea" },
    { id: 308, name: "Chocolate Milkshake", price: 119, imageurl: "https://loremflickr.com/400/300/chocolate,milkshake", description: "Rich Creamy Chocolate Milkshake" },
    { id: 309, name: "Coconut Water", price: 49, imageurl: "https://loremflickr.com/400/300/coconut,water", description: "Natural Fresh Coconut Water" },
    { id: 310, name: "Rose Milk", price: 59, imageurl: "https://loremflickr.com/400/300/pink,milk", description: "Sweet Rose Flavored Milk" },
    { id: 311, name: "Badam Milk", price: 89, imageurl: "https://loremflickr.com/400/300/almond,milk", description: "Almond Flavored Milk" },
    { id: 312, name: "Virgin Mojito", price: 99, imageurl: "https://loremflickr.com/400/300/mojito,mint", description: "Refreshing Mint Lime Mocktail" },
    { id: 313, name: "Watermelon Juice", price: 69, imageurl: "https://loremflickr.com/400/300/watermelon,juice", description: "Fresh Watermelon Juice" },
    { id: 314, name: "Strawberry Smoothie", price: 129, imageurl: "https://loremflickr.com/400/300/strawberry,smoothie", description: "Creamy Strawberry Smoothie" },
    { id: 315, name: "Filter Coffee", price: 49, imageurl: "https://loremflickr.com/400/300/filter,coffee", description: "Traditional South Indian Filter Coffee" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 py-10 px-6">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-blue-700">
          🥤 Refreshing Beverages
        </h1>
        <p className="text-gray-600 mt-3 text-lg">
          Cool down with our range of drinks and mocktails.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {beverageItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300 overflow-hidden"
          >
            <img
              src={item.imageurl}
              alt={item.name}
              className="w-full h-60 object-cover"
            />

            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {item.name}
              </h2>

              <p className="text-gray-500 mt-2">{item.description}</p>

              <div className="flex justify-between items-center mt-6">
                <span className="text-2xl font-bold text-blue-600">
                  ₹{item.price}
                </span>

                <button
                  onClick={() => {
                    addToCart(item);
                    toast.success(`${item.name} added to cart!`);
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-semibold transition duration-300"
                >
                  🛒 Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Beverages;