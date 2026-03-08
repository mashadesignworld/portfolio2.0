import { Outfit, Ovo } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const outfit = Outfit({
  subsets: ["latin"], 
  weight: ["400", "500", "600", "700"]
});

const ovo = Ovo({
  subsets: ["latin"], 
  weight: ["400"]
});

export const metadata = {
  title: "Masha-Designs | Portfolio",
  description: "Full-Stack Architect specializing in Next.js and Laravel ecosystems.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.className} ${ovo.className} antialiased leading-8 overflow-x-hidden bg-[#030712] text-white`}
      >
        {/* Using a main wrapper to ensure no margin collapse between sections */}
        <Navbar />
        <main className="bg-[#030712]">
          {children}
        </main>
      </body>
    </html>
  );
}