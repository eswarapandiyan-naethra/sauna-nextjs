// src/components/ui/Header.tsx

"use client";

import { Search, User, ShoppingCart } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {


  return (
    <header className="bg-black">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <div className="text-xl font-bold">
          <Link href="/">
            <Image
              src="/Sauna_Specialist_Logo_EN.png"
              alt="Sauna Specialist Logo"
              width={80}
              height={80}
              className="w-20 h-auto"
            />
          </Link>
        </div>

        {/* Navigation */}
        <nav className="space-x-6 hidden md:flex text-white">
          <Link className="hover:text-green-700" href="/product-category/saunas">
            Sauna
          </Link>
          <Link className="hover:text-green-700" href="/product-category/heater">
            Heater
          </Link>
          <Link className="hover:text-green-700" href="/product-category/accessories">
            Accessories
          </Link>
          <Link className="hover:text-green-700" href="/product-category/sauna-accessories">
            Sauna Parts
          </Link>
          <Link className="hover:text-green-700" href="/contact">
            Contact
          </Link>
        </nav>

        {/* Icons & Cart */}
        <div className="flex items-center space-x-4 text-white">
          <Link aria-label="Search" className="hover:text-gray-300" href="#">
            <Search size={20} />
          </Link>
          <Link aria-label="User" className="hover:text-gray-300" href="#">
            <User size={20} />
          </Link>
          <Link aria-label="Cart" className="hover:text-gray-300" href="#">
            <ShoppingCart size={20} />
          </Link>
          <button className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-600">
            Cart (0)
          </button>
        </div>
      </div>
    </header>
  );
}
