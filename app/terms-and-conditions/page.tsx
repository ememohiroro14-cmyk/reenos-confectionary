import Link from "next/link";

export default function TermsAndConditions() {
  return (
    <main className="max-w-4xl mx-auto px-8 py-20">

      <h1 className="text-5xl font-bold text-[#7B1E1E] mb-10">
        Terms & Conditions
      </h1>

      <div className="space-y-8 text-gray-700 leading-8">

        <p>
          Welcome to Reeno's Confectionery. By placing an order through our
          website or WhatsApp, you agree to these terms.
        </p>

        <h2 className="text-2xl font-semibold text-[#7B1E1E]">
          Orders
        </h2>

        <p>
          Orders are confirmed only after communication through our official
          WhatsApp number.
        </p>

        <h2 className="text-2xl font-semibold text-[#7B1E1E]">
          Payments
        </h2>

        <p>
          Payments are not processed on this website. Payment arrangements are
          made directly with Reeno's Confectionery after your order is confirmed.
        </p>

        <h2 className="text-2xl font-semibold text-[#7B1E1E]">
          Availability
        </h2>

        <p>
          Products are subject to availability. Prices and product sizes may
          change without prior notice.
        </p>

        <h2 className="text-2xl font-semibold text-[#7B1E1E]">
          Contact
        </h2>

        <p>
          For enquiries, please contact us through WhatsApp, Instagram or
          TikTok.
        </p>

      </div>

      <Link
        href="/"
        className="inline-block mt-12 text-[#7B1E1E] font-semibold"
      >
        ← Back to Home
      </Link>

    </main>
  );
}