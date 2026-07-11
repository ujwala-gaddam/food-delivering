import { toast } from "react-toastify";
import type { NonVegItems } from "../interfaces/NonvegItems";
import { useContext } from "react";
import { CartContext } from "../contextapi/CartContext";

function NonVeg() {
  const { addToCart } = useContext(CartContext);

  const nonVegItems: NonVegItems[] = [
    {
      id: 1,
      name: "Chicken Biryani",
      price: 249,
      imageurl: "https://foodish-api.com/images/biryani/biryani2.jpg",
      description: "Hyderabadi Chicken Biryani",
    },
    {
      id: 2,
      name: "Butter Chicken",
      price: 299,
      imageurl: "https://foodish-api.com/images/butter-chicken/butter-chicken1.jpg",
      description: "Creamy Butter Chicken",
    },
    {
      id: 3,
      name: "Chicken Kebab",
      price: 199,
      imageurl: "https://foodish-api.com/images/butter-chicken/butter-chicken2.jpg",
      description: "Juicy Chicken Kebab",
    },
    {
      id: 4,
      name: "Fish Fry",
      price: 229,
      imageurl: "https://foodish-api.com/images/butter-chicken/butter-chicken3.jpg",
      description: "Crispy Fish Fry",
    },
    {
      id: 5,
      name: "Fish Curry",
      price: 259,
      imageurl: "https://foodish-api.com/images/rice/rice4.jpg",
      description: "Traditional Fish Curry",
    },
    {
      id: 6,
      name: "Prawns Fry",
      price: 289,
      imageurl: "https://foodish-api.com/images/butter-chicken/butter-chicken4.jpg",
      description: "Fresh Prawns Fry",
    },
    {
      id: 7,
      name: "Prawns Biryani",
      price: 339,
      imageurl: "https://foodish-api.com/images/biryani/biryani3.jpg",
      description: "Delicious Prawns Biryani",
    },
    {
      id: 8,
      name: "Mutton Biryani",
      price: 349,
      imageurl: "https://foodish-api.com/images/biryani/biryani4.jpg",
      description: "Spicy Mutton Biryani",
    },
    {
      id: 9,
      name: "Mutton Curry",
      price: 319,
      imageurl: "https://foodish-api.com/images/rice/rice5.jpg",
      description: "Rich Mutton Curry",
    },
    {
      id: 10,
      name: "Chicken 65",
      price: 219,
      imageurl: "https://foodish-api.com/images/butter-chicken/butter-chicken5.jpg",
      description: "Spicy Chicken 65",
    },
    {
      id: 11,
      name: "Chicken Wings",
      price: 199,
      imageurl: "https://foodish-api.com/images/burger/burger2.jpg",
      description: "Hot Chicken Wings",
    },
    {
      id: 12,
      name: "Tandoori Chicken",
      price: 359,
      imageurl: "https://foodish-api.com/images/butter-chicken/butter-chicken6.jpg",
      description: "Charcoal Grilled Tandoori Chicken",
    },
    {
      id: 13,
      name: "Grilled Chicken",
      price: 279,
      imageurl: "https://foodish-api.com/images/butter-chicken/butter-chicken7.jpg",
      description: "Healthy Grilled Chicken",
    },
    {
      id: 14,
      name: "Chicken Fried Rice",
      price: 189,
      imageurl: "https://foodish-api.com/images/rice/rice6.jpg",
      description: "Chicken Fried Rice",
    },
    {
      id: 15,
      name: "Chicken Noodles",
      price: 179,
      imageurl: "https://foodish-api.com/images/pasta/pasta3.jpg",
      description: "Spicy Chicken Noodles",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 py-10 px-6">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-red-700">
          🍗 Non-Veg Specials
        </h1>
        <p className="text-gray-600 mt-3 text-lg">
          Freshly prepared delicious non-vegetarian dishes.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {nonVegItems.map((item) => (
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
                <span className="text-2xl font-bold text-green-600">
                  ₹{item.price}
                </span>

                <button
                  onClick={() => {
                    addToCart(item);
                    toast.success(`${item.name} added to cart!`);
                  }}
                  className="bg-green-600 hover:bg-red-600 text-white px-5 py-2 rounded-full font-semibold transition duration-300"
                >
                  🛒 addToCart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NonVeg;