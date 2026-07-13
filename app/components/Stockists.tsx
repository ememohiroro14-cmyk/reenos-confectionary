const stockists = [
  {
    name: "Aged Supermarket",
    location: "Along Ekredjebor Market",
    products: ["Fruit Parfait", "Greek Yogurt", "Tigernut Drink"],
  },
  {
    name: "Southfield Supermarket",
    location: "By Afiesere Junction",
    products: ["Fruit Parfait"],
  },
  {
    name: "T-Mart Supermarket",
    location: "Along Express Road, after Union Bank",
    products: ["Fruit Parfait"],
  },
  {
    name: "Zandas Supermarket",
    location: "Opposite Chicken Republic, Isoko Road",
    products: ["Fruit Parfait", "Greek Yogurt", "Tigernut Drink"],
  },
  {
    name: "Champions Supermarket",
    location: "Beside Zenith Bank, Ughelli",
    products: ["Fruit Parfait"],
  },
  {
    name: "Bestway Supermarket",
    location: "By Central Garage, Isoko Road",
    products: ["Fruit Parfait"],
  },
  {
    name: "ARC LEX",
    location: "Along Ekredjebor Road, before Powda Hotel",
    products: ["Fruit Parfait", "Greek Yogurt", "Tigernut Drink"],
  },
];

export default function Stockists() {
  return (
    <section
      id="stockists"
      className="bg-white py-24"
    >
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-[#7B1E1E]">
          Find Reeno's Near You
        </h2>

        <p className="text-center text-gray-600 mt-4 mb-16">
          You can also find our products at these trusted supermarkets across Ughelli.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {stockists.map((shop) => (

            <div
              key={shop.name}
              className="rounded-3xl bg-[#FFF8F3] shadow-lg p-8 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >

              <h3 className="text-2xl font-bold text-[#7B1E1E]">
                📍 {shop.name}
              </h3>

              <p className="mt-3 text-gray-700">
                {shop.location}
              </p>

              <div className="mt-6">

                <p className="font-semibold text-[#333333]">
                  Available Products
                </p>

                <ul className="mt-3 space-y-2">

                  {shop.products.map((product) => (

                    <li
                      key={product}
                      className="text-gray-800"
                    >
                      ✅ {product}
                    </li>

                  ))}

                </ul>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}