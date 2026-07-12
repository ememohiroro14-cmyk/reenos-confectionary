import FadeIn from "./FadeIn";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <FadeIn>
    <section
      id="home"
      className="bg-gradient-to-br from-[#FFF8F3] via-[#FFF5EE] to-[#FFF0E5] py-24"
    >
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}

        <div>

          <span className="inline-block bg-[#FBE9E7] text-[#7B1E1E] px-5 py-2 rounded-full text-sm font-semibold mb-6">
            Freshly Prepared Daily
          </span>

          <h1 className="text-6xl lg:text-7xl font-bold text-[#7B1E1E] leading-tight">
            Fresh.
            <br />
            Healthy.
            <br />
            Delicious.
          </h1>

          <p className="mt-8 text-xl text-gray-600 leading-9 max-w-xl">
            Handcrafted Fruit Parfaits, Greek Yogurt, Tigernut Drink and
            Fruity Zobo made fresh every day with premium ingredients,
            beautiful presentation and unforgettable taste.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <Link
              href="https://wa.me/2349014725381?text=Hello%20Reeno's%20Confectionery!%20I'd%20like%20to%20place%20an%20order."
              target="_blank"
              className="bg-[#7B1E1E] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:bg-[#5f1717] hover:scale-105 transition duration-300"
            >
              Order on WhatsApp
            </Link>

            <Link
              href="#products"
              className="border-2 border-[#7B1E1E] text-[#7B1E1E] px-8 py-4 rounded-full font-semibold hover:bg-[#7B1E1E] hover:text-white transition duration-300"
            >
              Explore Products
            </Link>

          </div>

          {/* Trust Badges */}

          <div className="mt-12 flex flex-wrap gap-6 text-sm font-medium text-gray-700">

            <div className="bg-white px-4 py-3 rounded-full shadow">
              🥣 Premium Ingredients
            </div>

            <div className="bg-white px-4 py-3 rounded-full shadow">
              💚 Healthy Choices
            </div>

            <div className="bg-white px-4 py-3 rounded-full shadow">
              📍 Available Across Ughelli
            </div>

          </div>

        </div>

        {/* Right Side */}

        <div className="relative flex justify-center">

          <div className="absolute -top-6 -left-6 w-40 h-40 bg-[#F8D9C5] rounded-full blur-3xl opacity-50"></div>

          <Image
            src="/images/parfait.jpg"
            alt="Reeno's Fruit Parfait"
            width={600}
            height={700}
            priority
            className="rounded-[35px] shadow-2xl relative z-10 object-cover"
          />

        </div>

      </div>
    </section>
    </FadeIn>
  );
}