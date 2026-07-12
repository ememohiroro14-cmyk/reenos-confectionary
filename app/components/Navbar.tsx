"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "Healthy Living", href: "#healthy-living" },
  { name: "Stockists", href: "#stockists" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur shadow-sm">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between">

          {/* Logo */}

          <Link href="#home" className="flex items-center">
            <Image
              src="/images/logo.png"
              alt="Reeno's Confectionery"
              width={120}
              height={120}
              priority
              className="object-contain"
            />
          </Link>

          {/* Desktop Menu */}

          <div className="hidden lg:flex items-center gap-8">

            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-[#7B1E1E] font-medium transition"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="https://wa.me/2349014725381"
              target="_blank"
              className="bg-[#7B1E1E] text-white px-6 py-3 rounded-full hover:bg-[#5f1717] transition"
            >
              Order Now
            </Link>

          </div>

          {/* Mobile Menu Button */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden"
          >
            {menuOpen ? (
              <X size={30} />
            ) : (
              <Menu size={30} />
            )}
          </button>

        </div>

        {/* Mobile Menu */}

        {menuOpen && (

          <div className="lg:hidden pb-6">

            {links.map((link) => (

              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-4 border-b text-gray-700 hover:text-[#7B1E1E]"
              >
                {link.name}
              </Link>

            ))}

            <Link
              href="https://wa.me/2349014725381"
              target="_blank"
              className="block mt-6 bg-[#7B1E1E] text-white text-center py-4 rounded-full"
            >
              Order on WhatsApp
            </Link>

          </div>

        )}

      </div>
    </nav>
  );
}