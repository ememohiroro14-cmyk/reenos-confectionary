import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#FFF8F3] flex flex-col items-center justify-center px-6 text-center">

      <h1 className="text-8xl font-extrabold text-[#7B1E1E]">
        404
      </h1>

      <h2 className="mt-4 text-4xl font-bold text-[#7B1E1E]">
        Oops! Page Not Found
      </h2>

      <p className="mt-6 max-w-lg text-gray-600 leading-8">
        The page you're looking for doesn't exist or may have been moved.
        But don't worry—our delicious treats are still waiting for you!
      </p>

      <Link
        href="/"
        className="mt-10 bg-[#7B1E1E] text-white px-8 py-4 rounded-full hover:bg-[#5f1717] transition"
      >
        🍓 Return to Home
      </Link>

    </main>
  );
}