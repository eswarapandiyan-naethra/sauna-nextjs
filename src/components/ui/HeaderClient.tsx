"use client";

import { useState, useEffect, MouseEvent } from "react";
import { Search, User, ShoppingCart, Menu, ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cartStore";
import MegaMenuSpecial from "../header/megaMenuSpecial";
import MegaMenuDefault from "../header/megaMenuDefault";

type Category = {
  id: number | string;
  name: string;
  slug: string;
};

type MegaMenuColumn = {
  child: Category | null;
  subcategories?: Category[];
};

type HeaderClientProps = {
  saunaParent?: Category | null;
  saunaMenuColumns?: MegaMenuColumn[];
  heatersParent?: Category | null;
  heatersMenuColumns?: MegaMenuColumn[];
  saunaPartsParent?: Category | null;
  saunaPartsMenuColumns?: MegaMenuColumn[];
  steamRoomParent?: Category | null;
  steamRoomMenuColumns?: MegaMenuColumn[];
  hotTubsParent?: Category | null;
  hotTubsMenuColumns?: MegaMenuColumn[];
  accessoriesParent?: Category | null;
  accessoriesMenuColumns?: MegaMenuColumn[];
};

export default function HeaderClient({
  saunaParent,
  saunaMenuColumns = [],
  heatersParent,
  heatersMenuColumns = [],
  saunaPartsParent,
  saunaPartsMenuColumns = [],
  steamRoomParent,
  steamRoomMenuColumns = [],
  hotTubsParent,
  hotTubsMenuColumns = [],
  accessoriesParent,
  accessoriesMenuColumns = [],
}: HeaderClientProps) {
  // Debug: Log received props
  // console.log("=== HeaderClient Props ===");
  // console.log("heatersMenuColumns:", heatersMenuColumns);
  // console.log("heatersMenuColumns length:", heatersMenuColumns.length);
  // if (heatersMenuColumns.length > 0) {
  //   console.log("First heater column:", heatersMenuColumns[0]);
  // }

  const { items } = useCartStore();
  const itemsCount = items.reduce((sum, i) => sum + i.qty, 0);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>(
    {}
  );

  // ✅ Handle window resize only
  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== "undefined" && window.innerWidth >= 1024) {
        setMobileOpen(false);
        setOpenDropdowns({});
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const toggleDropdown = (key: string) => {
    if (typeof window !== "undefined" && window.innerWidth >= 1024) return;

    setOpenDropdowns((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleArrowClick = (event: MouseEvent<HTMLElement>, key: string) => {
    event.preventDefault();
    event.stopPropagation();
    toggleDropdown(key);
  };

  // ✅ Define all mega menu items dynamically using props directly
  const megaMenus = [
    {
      key: "sauna",
      label: saunaParent?.name ?? "saunas",
      href: `/product-category/${saunaParent?.slug ?? "saunas"}`,
      columns: saunaMenuColumns,
    },
    {
      key: "heaters",
      label: heatersParent?.name ?? "Heater",
      href: `/product-category/${heatersParent?.slug ?? "heaters"}`,
      columns: heatersMenuColumns,
    },
    {
      key: "sauna-parts",
      label: saunaPartsParent?.name ?? "Sauna Parts",
      href: `/product-category/${saunaPartsParent?.slug ?? "sauna-parts"}`,
      columns: saunaPartsMenuColumns,
    },
    {
      key: "steam-room",
      label: steamRoomParent?.name ?? "Steam Room",
      href: `/product-category/${steamRoomParent?.slug ?? "steam-room"}`,
      columns: steamRoomMenuColumns,
    },
    {
      key: "hot-tubs",
      label: hotTubsParent?.name ?? "Hot Tubs",
      href: `/product-category/${hotTubsParent?.slug ?? "hot-tubs"}`,
      columns: hotTubsMenuColumns,
    },
    {
      key: "accessories",
      label: accessoriesParent?.name ?? "Accessories",
      href: `/product-category/${accessoriesParent?.slug ?? "accessories"}`,
      columns: accessoriesMenuColumns,
    },
  ];

  return (
    <header className="bg-black bg-center relative">
      <div className="w-full max-w-[1440px] mx-auto px-4 md:px-10 flex justify-between p-4 flex-wrap lg:flex-nowrap">
        {/* Logo */}
        <div className="text-xl font-bold lg:order-1 order-2 flex items-center">
          <Link href="/">
            <Image
              src="/Sauna_Specialist_Logo_EN.png"
              alt="Sauna Specialist Logo"
              width={96}
              height={96}
              priority
            />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="mobile_btn block md:hidden flex items-center lg:order-2 order-1 p-2 text-white"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          <Menu size={24} />
        </button>

        {/* Navigation */}
        <nav
          className={`absolute lg:static mob_cust lg:order-2 order-1 ${
            mobileOpen ? "block" : "hidden lg:block"
          }`}
        >
          <div className="w-full max-w-[1440px] mx-auto px-2 md:px-10 text-white">
            <div className="row">
              <div
                className="main_menu"
                style={{ display: mobileOpen ? "block" : undefined }}
              >
                <ul className="menu-new_menu">
                  {/* Dynamic Mega Menus */}
                  {megaMenus.map((item) => {
                    const isOpen = openDropdowns[item.key];
                    if (!item.columns || item.columns.length === 0) {
                      return (
                        <li key={item.key} className="relative">
                          <Link href={item.href}>{item.label}</Link>
                        </li>
                      );
                    }

                    return (
                      <li
                        key={item.key}
                        className={`mega_menu_dropdown mega_menu_demo_2 has_dropdown ${
                          isOpen ? "open" : ""
                        }`}
                      >
                        <Link
                          href={item.href}
                          className="flex items-center gap-1 hover:text-emerald-400 transition-colors"
                        >
                          <span>{item.label}</span>
                          <button
                            type="button"
                            onClick={(event) =>
                              handleArrowClick(event, item.key)
                            }
                            className="ml-1"
                          >
                            <ChevronDown
                              size={20}
                              className={`transition-transform duration-200 ${
                                isOpen ? "rotate-180" : "rotate-0"
                              }`}
                            />
                          </button>
                        </Link>

                        {["heaters", "accessories"].includes(item.key) ? (
                          <MegaMenuSpecial columns={item.columns} />
                        ) : (
                          <MegaMenuDefault columns={item.columns} />
                        )}
                      </li>
                    );
                  })}

                  {/* Additional Static Links */}
                  <li className="relative">
                    <Link href="/contact">Contact</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </nav>

        {/* Icons Section */}
        <div className="flex space-x-4 text-white items-center lg:order-3 order-3">
          <Link href="#" aria-label="Search" className="hover:text-gray-300">
            <Search size={20} />
          </Link>
          <Link
            href="#"
            aria-label="User"
            className="hover:text-gray-300 hidden lg:block"
          >
            <User size={20} />
          </Link>
          <Link href="/cart" aria-label="Cart" className="hover:text-gray-300">
            <ShoppingCart size={20} />
          </Link>
          <Link
            href="/cart"
            className="text-white px-4 py-2 rounded ml_0 hidden lg:block bg-green-700 hover:bg-green-600"
          >
            Cart ({itemsCount})
          </Link>
        </div>
      </div>
    </header>
  );
}
