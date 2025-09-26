"use client";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-transparent backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div>
          <Link href="/">
            <Image
              src="/assets/logo.png"
              alt="My Logo"
              width={120}
              height={40}
              priority
              className="object-contain"
            />
          </Link>
        </div>

        {/* Sign In Button */}
        <div>
          <Link
            href="/signin"
            className="bg-[#FF00FF] text-white px-5 py-2 rounded-lg font-semibold hover:bg-white hover:text-[#FF00FF] border-2 border-[#FF00FF] transition duration-300"
          >
            Sign In
          </Link>
        </div>
      </div>
    </header>
  );
}
