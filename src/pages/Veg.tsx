import { toast } from "react-toastify";
import type { Product } from "../interfaces/Product";
import { useContext } from "react";
import { CartContext } from "../contextapi/CartContext";



function Veg() {
  const { addToCart } = useContext(CartContext);
  const VegItems: Product[] = [
  {
    id: 101,
    name: "Paneer Butter Masala",
    price:1,
    imageurl: "https://foodish-api.com/images/rice/rice1.jpg",
    description: "Creamy Paneer Butter Masala",
  },
  {
    id: 102,
    name: "Veg Biryani",
    price: 199,
    imageurl: "https://foodish-api.com/images/biryani/biryani1.jpg",
    description: "Aromatic Veg Dum Biryani",
  },
  {
    id: 103,
    name: "Masala Dosa",
    price: 149,
    imageurl: "https://foodish-api.com/images/dosa/dosa1.jpg",
    description: "Crispy Masala Dosa",
  },
  {
    id: 104,
    name: "Idli Sambar",
    price: 99,
    imageurl: "https://foodish-api.com/images/idly/idly1.jpg",
    description: "Soft Idli with Sambar",
  },
  {
    id: 105,
    name: "Veg Fried Rice",
    price: 179,
    imageurl: "https://foodish-api.com/images/rice/rice2.jpg",
    description: "Delicious Veg Fried Rice",
  },
  {
    id: 106,
    name: "Veg Noodles",
    price: 169,
    imageurl: "https://foodish-api.com/images/pasta/pasta1.jpg",
    description: "Spicy Veg Hakka Noodles",
  },
  {
    id: 107,
    name: "Veg Samosa",
    price: 59,
    imageurl: "https://foodish-api.com/images/samosa/samosa1.jpg",
    description: "Crispy Fried Samosa with Spiced Potato Filling",
  },
  {
    id: 108,
    name: "Veg Pizza",
    price: 299,
    imageurl: "https://foodish-api.com/images/pizza/pizza1.jpg",
    description: "Loaded Veggie Cheese Pizza",
  },
  {
    id: 109,
    name: "Veg Burger",
    price: 129,
    imageurl: "https://foodish-api.com/images/burger/burger1.jpg",
    description: "Crispy Veg Patty Burger",
  },
  {
    id: 110,
    name: "Rava Dosa",
    price: 159,
    imageurl: "https://foodish-api.com/images/dosa/dosa2.jpg",
    description: "Crispy Semolina Rava Dosa",
  },
  {
    id: 111,
    name: "Veg Pulao",
    price: 189,
    imageurl: "https://foodish-api.com/images/rice/rice3.jpg",
    description: "Fragrant Vegetable Pulao",
  },
  {
    id: 112,
    name: "Idli Fry",
    price: 119,
    imageurl: "https://foodish-api.com/images/idly/idly2.jpg",
    description: "Pan Fried Crispy Idli Bites",
  },
  {
    id: 113,
    name: "Veg Pasta",
    price: 209,
    imageurl: "https://foodish-api.com/images/pasta/pasta2.jpg",
    description: "Creamy White Sauce Veg Pasta",
  },
  {
    id: 114,
    name: "Onion Samosa",
    price: 69,
    imageurl: "https://foodish-api.com/images/samosa/samosa2.jpg",
    description: "Crunchy Onion Stuffed Samosa",
  },
  {
    id: 115,
    name: "Veg Sweet Dessert",
    price: 89,
    imageurl: "https://foodish-api.com/images/dessert/dessert1.jpg",
    description: "Traditional Indian Sweet Dessert",
  },
];
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-lime-100 py-10 px-6">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-green-700">
          🥗 Veg Specials
        </h1>

        <p className="text-gray-600 mt-3 text-lg">
          Fresh, healthy and delicious vegetarian dishes.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {VegItems.map((veg) => (
          <div
            key={veg.id}
            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300 overflow-hidden"
          >
            <img
              src={veg.imageurl}
              alt={veg.name}
              className="w-full h-60 object-cover"
            />

            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {veg.name}
              </h2>

              <p className="text-gray-500 mt-2">
                {veg.description}
              </p>

              <div className="flex justify-between items-center mt-6">
                <span className="text-2xl font-bold text-green-600">
                  ₹{veg.price}
                </span>

                <button
                 onClick={() => { 
                  console.log("3️⃣ Button clicked, veg item:", veg);
                  addToCart(veg);
                toast.success(`${veg.name} added to cart!`);
                }}
                  className="bg-green-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-semibold transition duration-300"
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

export default Veg;