import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>

          <span className="bg-white text-orange-600 px-4 py-2 rounded-full font-semibold">
            🍔 Fast Food Delivery
          </span>

          <h1 className="text-6xl font-extrabold text-white leading-tight mt-6">
            Delicious Food
            <br />
            Delivered
            <br />
            <span className="text-yellow-300">
              In 30 Minutes
            </span>
          </h1>

          <p className="text-white text-xl mt-8 max-w-lg">
          Explore a wide variety of Veg and Non-Veg dishes, freshly prepared and
           delivered fast to satisfy your cravings.
           </p>

          <div className="flex gap-5 mt-10">

            <Link
              to="/menu"
              className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold hover:bg-yellow-200 transition"
            >
              🍕 Order Now
            </Link>

            <Link
              to="/offers"
              className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-orange-600 transition"
            >
              🎁 View Offers
            </Link>

          </div>

          {/* Quick Stats */}
          <div className="flex gap-10 mt-12 text-white">

            <div>
              <h2 className="text-3xl font-bold">500+</h2>
              <p>Restaurants</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">30 Min</h2>
              <p>Delivery</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">50K+</h2>
              <p>Happy Customers</p>
            </div>

          </div>

        </div>

        {/* Right Side */}
        <div className="flex justify-center">

          <img
            src="https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=900"
            alt="Delicious Food"
            className="rounded-full w-[550px] h-[550px] object-cover shadow-2xl border-8 border-white"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;