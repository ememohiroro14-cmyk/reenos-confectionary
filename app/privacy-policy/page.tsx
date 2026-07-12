import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <main className="max-w-4xl mx-auto px-8 py-20">

      <h1 className="text-5xl font-bold text-[#7B1E1E] mb-10">
        Privacy Policy
      </h1>

      <div className="space-y-8 text-gray-700 leading-8">

        <p>
          At <strong>Reeno's Confectionery</strong>, your privacy matters to us.
          We only collect the information necessary to respond to enquiries and
          process orders made through WhatsApp.
        </p>

        <h2 className="text-2xl font-semibold text-[#7B1E1E]">
          Information We Collect
        </h2>

        <p>
          We may collect your name, phone number and order details when you
          contact us through WhatsApp or our social media platforms.
        </p>

        <h2 className="text-2xl font-semibold text-[#7B1E1E]">
          How We Use Your Information
        </h2>

        <p>
          Your information is used solely to communicate with you, process your
          orders and improve our customer service.
        </p>

        <h2 className="text-2xl font-semibold text-[#7B1E1E]">
          Your Privacy
        </h2>

        <p>
          We never sell or share your personal information with third parties.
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