'use client';

import Link from 'next/link';
import Image from 'next/image';

// Define the Navbar component
export default function Navbar() {
  return (
    // The main container for the navigation bar
    <nav className="w-full p-4 flex justify-between items-center shadow-md" style={{ background: 'var(--background)' }}>
      {/* Left side: Logo and App Name, linking to the homepage */}
      <Link href="/" className="flex items-center gap-3">
        <Image
          src="/logo/logo-192x192.png" // Path to your logo in the 'public' folder
          alt="My Meal Planner Logo"
          width={40} // Smaller size for the navbar
          height={40}
          className="rounded-md"
        />
        <span className="text-xl font-bold text-primary hidden sm:block">
          My Meal Planner
        </span>
      </Link>

      {/* Right side: Navigation Links */}
      <div className="flex items-center gap-6 text-secondary font-medium">
        <Link href="/" className="flex items-center gap-3">
        <span className="text-xl font-bold text-primary hidden sm:block">
          🏠
        </span>
      </Link>
        <Link href="/search" className="hover:text-accent transition-colors">
          Search Recipes
        </Link>
        <Link href="/planner" className="hover:text-accent transition-colors">
          Meal Planner
        </Link>
        <Link href="/assistant" className="hover:text-accent transition-colors">
          AI Assistant
        </Link>
      </div>
    </nav>
  );
}