import FadeIn from "./FadeIn";
export default function About() {
  return (
    <FadeIn>
    <section
      id="about"
      className="bg-white py-24"
    >
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">

        <div>
          <img
            src="/images/shop.jpg"
            alt="Reeno's Shop"
            className="rounded-3xl shadow-xl"
          />
        </div>

        <div>

          <h2 className="text-5xl font-bold text-[#7B1E1E]">
            About Reeno's
          </h2>

          <p className="mt-8 text-gray-600 leading-8 text-lg">

            Reeno's Confectionery is passionate about creating
            fresh, healthy and delicious treats for everyone.

            We specialize in premium Greek Yogurt,
            Fruit Parfait, Tigernut Drink,
            Fruity Zobo and other refreshing products,
            carefully prepared using quality ingredients.

          </p>

          <p className="mt-6 text-gray-600 leading-8">

            Whether you're enjoying a quick healthy snack
            or ordering for family and friends,
            every cup is prepared with freshness,
            care and love.

          </p>

        </div>

      </div>
    </section>
    </FadeIn>
  );
}