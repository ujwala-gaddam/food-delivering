import { toast } from "react-toastify";
import type { Product } from "../interfaces/Product";
import { useContext } from "react";
import { CartContext } from "../contextapi/CartContext";

function Desserts() {
  const { addToCart } = useContext(CartContext);

  const dessertItems: Product[] = [
    {
      id: 201,
      name: "Gulab Jamun",
      price: 89,
      imageurl: "https://foodish-api.com/images/dessert/dessert1.jpg",
      description: "Soft Sweet Milk Dumplings in Sugar Syrup",
    },
    {
      id: 202,
      name: "Rasgulla",
      price: 79,
      imageurl: "https://foodish-api.com/images/dessert/dessert2.jpg",
      description: "Spongy Sweet Cheese Balls in Syrup",
    },
    {
      id: 203,
      name: "Chocolate Brownie",
      price: 129,
      imageurl: "https://foodish-api.com/images/dessert/dessert3.jpg",
      description: "Rich Fudgy Chocolate Brownie",
    },
    {
      id: 204,
      name: "Ice Cream Sundae",
      price: 149,
      imageurl: "https://foodish-api.com/images/dessert/dessert4.jpg",
      description: "Creamy Ice Cream with Toppings",
    },
    {
      id: 205,
      name: "Kheer",
      price: 99,
      imageurl: "https://foodish-api.com/images/dessert/dessert5.jpg",
      description: "Traditional Indian Rice Pudding",
    },
    {
      id: 206,
      name: "Jalebi",
      price: 69,
      imageurl: "https://foodish-api.com/images/dessert/dessert6.jpg",
      description: "Crispy Sweet Spiral Fried in Syrup",
    },
    {
      id: 207,
      name: "Rasmalai",
      price: 109,
      imageurl: "https://foodish-api.com/images/dessert/dessert7.jpg",
      description: "Soft Cheese Patties in Sweet Milk",
    },
    {
      id: 208,
      name: "Chocolate Cake",
      price: 179,
      imageurl: "https://foodish-api.com/images/dessert/dessert8.jpg",
      description: "Moist Layered Chocolate Cake",
    },
    {
      id: 209,
      name: "Kulfi",
      price: 89,
      imageurl: "https://foodish-api.com/images/dessert/dessert9.jpg",
      description: "Traditional Indian Frozen Dessert",
    },
    {
      id: 210,
      name: "Halwa",
      price: 79,
      imageurl: "https://foodish-api.com/images/dessert/dessert10.jpg",
      description: "Warm Semolina Sweet Halwa",
    },
    {
      id: 211,
      name: "Cheesecake",
      price: 199,
      imageurl: "https://foodish-api.com/images/dessert/dessert11.jpg",
      description: "Creamy Baked Cheesecake Slice",
    },
    {
      id: 212,
      name: "Fruit Custard",
      price: 99,
      imageurl: "https://foodish-api.com/images/dessert/dessert12.jpg",
      description: "Chilled Custard with Fresh Fruits",
    },
    {
      id: 213,
      name: "Donuts",
      price: 89,
      imageurl: "https://foodish-api.com/images/dessert/dessert13.jpg",
      description: "Glazed Sugar Donuts",
    },
    {
      id: 214,
      name: "Tiramisu",
      price: 219,
      imageurl: "https://foodish-api.com/images/dessert/dessert14.jpg",
      description: "Classic Italian Coffee Dessert",
    },
    {
      id: 215,
      name: "Waffles",
      price: 159,
      imageurl: "https://foodish-api.com/images/dessert/dessert15.jpg",
      description: "Crispy Belgian Waffles with Syrup",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-100 py-10 px-6">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-pink-700">
          🍰 Dessert Delights
        </h1>
        <p className="text-gray-600 mt-3 text-lg">
          Sweet treats to end your meal on a perfect note.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {dessertItems.map((item) => (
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
                <span className="text-2xl font-bold text-pink-600">
                  ₹{item.price}
                </span>

                <button
                  onClick={() => {
                    addToCart(item);
                    toast.success(`${item.name} added to cart!`);
                  }}
                  className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-2 rounded-full font-semibold transition duration-300"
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

export default Desserts;