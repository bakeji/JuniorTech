import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster} from "sonner";

export const metadata: Metadata = {
  title: { default: "JuniorTech — Virtual Tech School", template: "%s | JuniorTech" },
  description: "JuniorTech Virtual Tech School — practical tech education for kids aged 10–16. Learn web development through fun, project-based courses.",
  keywords: ["kids coding", "web development for kids", "tech school", "HTML CSS JavaScript for kids", "virtual coding school"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>

        <Footer />
         <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
