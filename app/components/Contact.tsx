// import { MapPin } from "lucide-react";
import FadeIn from "./FadeIn";
import Link from "next/link";
import {
  Phone,
  MapPin,
  Clock3,
} from "lucide-react";

export default function Contact() {
  return (
    <FadeIn>
    <section
      id="contact"
      className="bg-white py-24"
    >
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center">

          <h2 className="text-5xl font-bold text-[#7B1E1E]">
            Let's Get in Touch
          </h2>

          <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
            We'd love to serve you! Whether you're ordering a healthy treat,
            making enquiries or placing a bulk order, we're just a message away.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-12 mt-16">

          {/* Contact Details */}

          <div className="bg-[#FFF8F3] rounded-3xl p-10 shadow-lg">

            <h3 className="text-3xl font-bold text-[#7B1E1E] mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">

              <div>
                <div className="flex items-center gap-2 mb-2">
                    <MapPin className="text-[#7B1E1E]" size={20} />
                    <h4 className="font-semibold text-[#7B1E1E]">
                        Shop Address
                    </h4>
</div>

                <p className="text-gray-600">
                  Ekrejebor Road by the Market,
                  Ughelli, Delta State.
                </p>
                <div className="mt-10 rounded-3xl overflow-hidden shadow-xl">

  <iframe
    src="https://www.google.com/maps?q=Ekrejebor+Road+Market,+Ughelli,+Delta+State&output=embed"
    width="100%"
    height="350"
    loading="lazy"
    className="border-0"
  ></iframe>

</div>

<div className="mt-6">

  <a
    href="https://maps.app.goo.gl/BU57dcFmZvgugmqv9?g_st=ic"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block bg-[#7B1E1E] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#5f1717] transition"
  >
    📍 Get Directions
  </a>

</div>
              </div>

              <div>
               <div className="flex items-center gap-2 mb-2">
                    <Phone className="text-[#7B1E1E]" size={20} />
                    <h4 className="font-semibold text-[#7B1E1E]">
                        Phone
                    </h4>
</div>

                <p className="text-gray-600">
                  09014725381
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                <Clock3 className="text-[#7B1E1E]" size={20} />
                <h4 className="font-semibold text-[#7B1E1E]">
                    Opening Hours
                </h4>
</div>

                <p className="text-gray-600">
                  Monday - Saturday
                  <br />
                  9:00 AM - 6:00 PM
                </p>
              </div>

            </div>

          </div>

          {/* Social Media */}

          <div className="bg-[#FFF8F3] rounded-3xl p-10 shadow-lg">

            <h3 className="text-3xl font-bold text-[#7B1E1E] mb-8">
              Connect With Us
            </h3>

            <div className="space-y-5">

              <Link
                href="https://wa.me/2349014725381"
                target="_blank"
                className="block bg-green-600 text-white text-center py-4 rounded-full hover:bg-green-700 transition"
              >
                Chat on WhatsApp
              </Link>

              <Link
                href="https://www.instagram.com/reenos_confectionery_"
                target="_blank"
                className="block bg-pink-600 text-white text-center py-4 rounded-full hover:bg-pink-700 transition"
              >
                Follow on Instagram
              </Link>

              <Link
                href="https://www.tiktok.com/@reenosparfait"
                target="_blank"
                className="block bg-black text-white text-center py-4 rounded-full hover:bg-gray-800 transition"
              >
                Follow on TikTok
              </Link>

            </div>

          </div>

        </div>

      </div>
    </section>
    </FadeIn>
  );
}