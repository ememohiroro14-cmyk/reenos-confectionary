"use client";

import Image from "next/image";

export default function Loader() {
  return (
    <div className="fixed inset-0 bg-[#FFF8F3] flex flex-col items-center justify-center z-[9999] animate-fadeOut">

      <Image
        src="/images/logo.png"
        alt="Reeno's Confectionery"
        width={220}
        height={220}
        priority
        className="animate-logo"
      />

      <h1 className="mt-6 text-4xl font-bold text-[#7B1E1E]">
        Reeno's Confectionery
      </h1>

      <p className="mt-3 text-lg text-gray-600 text-center">
        Freshly Made.
        <br />
        Beautifully Served.
        <br />
        Unforgettably Delicious.
      </p>

    </div>
  );
}