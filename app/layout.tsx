import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// We only import the Footer now
import Footer from "./components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "My Meal Planner",
  description: "Discover recipes and create personalized meal plans...",
};

// This is the root layout that wraps the entire application. 
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} flex flex-col min-h-screen`}>
        <main className="flex-grow">
          {/* Here the pages */}
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}