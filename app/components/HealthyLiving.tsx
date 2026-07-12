const tips = [
  {
    title: "Greek Yogurt",
    tip: "A rich source of protein and calcium that makes a satisfying snack.",
  },
  {
    title: "Fruit Parfait",
    tip: "Combines fresh fruits, yogurt and granola for a delicious, balanced treat.",
  },
  {
    title: "Tigernut Drink",
    tip: "Naturally dairy-free and a source of fibre.",
  },
  {
    title: "Fruity Zobo",
    tip: "A refreshing hibiscus drink infused with fruit flavours.",
  },
];

export default function HealthyLiving() {
  return (
    <section className="bg-[#FFF8F3] py-24">

      <div className="max-w-6xl mx-auto px-8">

        <h2 className="text-5xl text-center font-bold text-[#7B1E1E]">
          Healthy Living Corner
        </h2>

        <p className="text-center text-gray-600 mt-5 mb-14">
          Small healthy choices can make a big difference.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {tips.map((item) => (

            <div
              key={item.title}
              className="bg-white rounded-3xl shadow-lg p-8"
            >

              <h3 className="text-2xl font-bold text-[#7B1E1E]">
                {item.title}
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                {item.tip}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}