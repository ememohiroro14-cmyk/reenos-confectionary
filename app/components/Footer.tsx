import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#7B1E1E] text-white py-14 mt-24">
      <div className="max-w-7xl mx-auto px-8">

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          <div>

            <h2 className="text-3xl font-bold">
              Reeno's Confectionery
            </h2>

            <p className="mt-3 text-gray-200 max-w-md">
              Freshly Made. Beautifully Served.
              Unforgettably Delicious.
            </p>

          </div>

          <div className="flex gap-6">

            <Link href="#home">Home</Link>

            <Link href="#products">Products</Link>

            <Link href="#gallery">Gallery</Link>

            <Link href="#contact">Contact</Link>

          </div>

        </div>

        <hr className="my-8 border-white/20" />

        <p className="text-center text-sm text-gray-300">
          © 2025 Reeno's Confectionery. All Rights Reserved.
        </p>

        <div className="mt-6 flex justify-center gap-6 text-sm">

  <Link
    href="/privacy-policy"
    className="hover:underline"
  >
    Privacy Policy
  </Link>

  <Link
    href="/terms-and-conditions"
    className="hover:underline"
  >
    Terms & Conditions
  </Link>

</div>

      </div>
    </footer>
  );
}