import Link from "next/link";
import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <Link
      href="https://wa.me/2349014725381"
      target="_blank"
      className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition duration-300 hover:scale-110 z-50"
    >
      <MessageCircle size={30} />
    </Link>
  );
}