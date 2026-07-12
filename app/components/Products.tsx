import Link from "next/link";
import FadeIn from "./FadeIn";

const products = [
  {
    name: "Fruit Parfait",
    image: "/images/parfait.jpg",
    description:
      "Fresh fruits layered with creamy Greek yogurt and crunchy granola for a delicious and refreshing treat.",
    sizes: [
      { size: "350ml", price: "₦4,200" },
      { size: "500ml", price: "₦6,000" },
      { size: "1 Litre", price: "₦11,000" },
    ],
    benefits: [
      "Fresh fruits",
      "Protein-rich yogurt",
      "Crunchy granola",
      "Perfect for breakfast or dessert",
    ],
  },
  {
    name: "Greek Yogurt",
    image: "/images/greek-yogurt.jpg",
    description:
      "Creamy homemade Greek yogurt prepared fresh every day using premium ingredients.",
    sizes: [
      { size: "500g", price: "₦4,200" },
      { size: "1 Litre", price: "₦8,000" },
      { size: "Custom Sizes", price: "Available" },
    ],
    benefits: [
      "Rich in protein",
      "Source of calcium",
      "Healthy everyday snack",
      "Smooth and creamy",
    ],
  },
  {
    name: "Tigernut Drink",
    image: "/images/tigernut.jpg",
    description:
      "Refreshing homemade tigernut drink made from carefully selected natural ingredients.",
    sizes: [
      { size: "250ml", price: "₦2,500" },
      { size: "Custom Sizes", price: "Available" },
    ],
    benefits: [
      "Naturally dairy-free",
      "Source of fibre",
      "Refreshing",
      "Made fresh daily",
    ],
  },
  {
    name: "Fruity Zobo",
    image: "/images/zobo.jpg",
    description:
      "Refreshing hibiscus drink infused with delicious fruit flavours.",
    sizes: [
      { size: "350ml", price: "₦700" },
      { size: "500ml", price: "₦1,000" },
      { size: "Custom Sizes", price: "Available" },
    ],
    benefits: [
      "Refreshing",
      "Fruit infused",
      "Served chilled",
      "Perfect for every occasion",
    ],
  },
];

export default function Products() {
  return (
    <FadeIn>
    <section id="products" className="bg-[#FFF8F3] py-24">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-[#7B1E1E]">
          Our Signature Collection
        </h2>

        <p className="text-center text-gray-600 mt-5 mb-16">
          Freshly Made. Beautifully Served. Unforgettably Delicious.
        </p>

        <div className="grid md:grid-cols-2 gap-10">

          {products.map((product) => (

            <div
              key={product.name}
              className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
            >

              <img
                src={product.image}
                alt={product.name}
                className="w-full h-72 object-cover"
              />

             <div className="p-8 flex flex-col flex-1">

                <h3 className="text-3xl font-bold text-[#7B1E1E]">
                  {product.name}
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  {product.description}
                </p>

                <h4 className="mt-8 text-xl font-semibold text-[#7B1E1E]">
                  Available Sizes
                </h4>

                <div className="mt-4 space-y-3">

                  {product.sizes.map((item) => (

                    <div
                      key={item.size}
                      className="flex justify-between items-center bg-[#FFF8F3] rounded-xl px-4 py-3"
                    >
                      <span>{item.size}</span>

                      <span className="font-bold text-[#7B1E1E]">
                        {item.price}
                      </span>

                    </div>

                  ))}

                </div>

                <h4 className="mt-8 text-xl font-semibold text-[#7B1E1E]">
                  Health Benefits
                </h4>

                <ul className="mt-4 space-y-2 text-gray-700">

                  {product.benefits.map((benefit) => (

                    <li key={benefit}>
                      ✅ {benefit}
                    </li>

                  ))}

                </ul>

                <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-4">

                  <p className="text-sm text-gray-700">
                    <strong>Need a custom size?</strong>
                    <br />
                    We also prepare custom orders for birthdays,
                    offices, celebrations and bulk purchases.
                    Contact us on WhatsApp for a personalised quote.
                  </p>

                </div>

                <Link
                  href={`https://wa.me/2349014725381?text=Hello%20Reeno's%20Confectionery!%20I'd%20like%20to%20order%20${encodeURIComponent(
                    product.name
                  )}.`}
                  target="_blank"
                  className="block mt-auto text-center bg-[#7B1E1E] text-white py-4 rounded-full font-semibold hover:bg-[#5d1515] transition"
                >
                  Order on WhatsApp
                </Link>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
    </FadeIn>
  );
}