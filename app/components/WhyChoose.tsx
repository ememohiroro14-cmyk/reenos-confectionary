import FadeIn from "./FadeIn";

const features = [
  {
    title: "Freshly Made Daily",
    description:
      "Every product is prepared fresh to ensure quality and great taste.",
    icon: "🥣",
  },
  {
    title: "Premium Ingredients",
    description:
      "We use quality ingredients to create delicious and healthy treats.",
    icon: "🍓",
  },
  {
    title: "Hygienically Prepared",
    description:
      "Prepared with care in a clean and safe environment.",
    icon: "✨",
  },
  {
    title: "Trusted Across Ughelli",
    description:
      "Available in multiple supermarkets and loved by our customers.",
    icon: "❤️",
  },
];

export default function WhyChoose() {
  return (
    <FadeIn>
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-[#7B1E1E]">
          Why Choose Reeno's?
        </h2>

        <p className="text-center text-gray-600 mt-4 mb-16">
          Freshness, quality and customer satisfaction are at the heart of everything we do.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((feature) => (

            <div
              key={feature.title}
              className="bg-[#FFF8F3] rounded-3xl p-8 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >

              <div className="text-5xl mb-5">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold text-[#7B1E1E]">
                {feature.title}
              </h3>

              <p className="text-gray-600 mt-4">
                {feature.description}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
    </FadeIn>
  );
}