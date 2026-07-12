import Image from "next/image";
import FadeIn from "./FadeIn";
const images = [
  {
    image: "/images/parfait.jpg",
    title: "Fruit Parfait",
  },
  {
    image: "/images/parfait-large.jpg",
    title: "Large Fruit Parfait",
  },
  {
    image: "/images/greek-yogurt.jpg",
    title: "Greek Yogurt",
  },
  {
    image: "/images/greek-large.jpg",
    title: "Large Greek Yogurt",
  },
  {
    image: "/images/tigernut.jpg",
    title: "Tigernut Drink",
  },
  {
    image: "/images/tigernut-large.jpg",
    title: "Large Tigernut",
  },
  {
    image: "/images/zobo.jpg",
    title: "Fruity Zobo",
  },
  {
    image: "/images/zobo-large.jpg",
    title: "Large Fruity Zobo",
  },
  {
    image: "/images/shop.jpg",
    title: "Visit Our Shop",
  },
];

export default function Gallery() {
  return (
    <FadeIn>
    <section
      id="gallery"
      className="bg-[#FFF8F3] py-24"
    >
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-[#7B1E1E]">
          Gallery
        </h2>

        <p className="text-center text-gray-600 mt-5 mb-16">
          Every product is freshly prepared using premium ingredients and served with care.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {images.map((item) => (

            <div
              key={item.title}
              className="group overflow-hidden rounded-3xl shadow-xl bg-white"
            >

             <Image
  src={item.image}
  alt={item.title}
  width={600}
  height={600}
  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
  sizes="(max-width: 768px) 100vw, 33vw"
/>

              <div className="p-5">

                <h3 className="text-xl font-bold text-[#7B1E1E]">
                  {item.title}
                </h3>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
    </FadeIn>
  );
}