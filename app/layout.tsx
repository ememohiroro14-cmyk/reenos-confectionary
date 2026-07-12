import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Reeno's Confectionery | Freshly Made. Beautifully Served.",
  description:
    "Premium Fruit Parfaits, Greek Yogurt, Tigernut Drink and Fruity Zobo handcrafted daily in Ughelli, Delta State.",

  keywords: [
    "Fruit Parfait",
    "Greek Yogurt",
    "Tigernut Drink",
    "Fruity Zobo",
    "Ughelli",
    "Delta State",
    "Healthy Desserts",
    "Reeno's Confectionery",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable}`}
    >
      <body className="font-[var(--font-body)] bg-[#FAFAFA] text-gray-800">
        {children}
      </body>
    </html>
  );
}