// // src/components/ui/Header.tsx
// "use client";

// import { Search, User, ShoppingCart } from "lucide-react";
// import Link from "next/link";
// import Image from "next/image";
// import {
//   getCategoryBySlug,
//   getChildcategoriesByParent,
//   getSubcategoriesByChild,
// } from "@/services/categoryService";
// import { useCartStore } from "@/store/cartStore";

// // Build Heaters category hierarchy for mega menu
// const heatersParent = await getCategoryBySlug("heaters");
// const heatersChildren = heatersParent
//   ? await getChildcategoriesByParent(heatersParent.id)
//   : [];
// const heatersMenuColumns = await Promise.all(
//   heatersChildren.map(async (child: any) => {
//     const subcategories = await getSubcategoriesByChild(child.id);
//     return { child, subcategories };
//   })
// );

// // Build Sauna parts category hierarchy for mega menu
// const saunaPartsParent = await getCategoryBySlug("sauna-parts");
// // console.log("saunaPartsParent", saunaPartsParent);
// const saunaPartsChildren = saunaPartsParent
//   ? await getChildcategoriesByParent(saunaPartsParent.id)
//   : [];
// // console.log("saunaPartsChildren", saunaPartsChildren);
// const saunaPartsMenuColumns = await Promise.all(
//   saunaPartsChildren.map(async (child: any) => {
//     const subcategories = await getSubcategoriesByChild(child.id);
//     return { child, subcategories };
//   })
// );

// const steamRoomParent = await getCategoryBySlug("steam-room");
// console.log("steamRoomParent", steamRoomParent.id);
// const steamRoomChildren = saunaPartsParent
//   ? await getChildcategoriesByParent(steamRoomParent.id)
//   : [];
// const steamRoomMenuColumns = await Promise.all(
//   steamRoomChildren.map(async (child: any) => {
//     const subcategories = await getSubcategoriesByChild(child.id);
//     // console.log("subcategories", subcategories);
//     return { child, subcategories };
//   })
// );

// const hotTubsParent = await getCategoryBySlug("hot-tubs");
// console.log("hotTubsParent", hotTubsParent.id);
// const hotTubsChildren = hotTubsParent
//   ? await getChildcategoriesByParent(hotTubsParent.id)
//   : [];
// const hotTubsMenuColumns = await Promise.all(
//   hotTubsChildren.map(async (child: any) => {
//     const subcategories = await getSubcategoriesByChild(child.id);
//     return { child, subcategories };
//   })
// );

// const { items } = useCartStore();

// // Calculate the total quantity of items in the cart
// const itemsCount = items.reduce((sum, i) => sum + i.qty, 0);

// export default function Header() {
//   return (
//     <header className="bg-black">
//       <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
//         {/* Logo */}
//         <div className="text-xl font-bold">
//           <Link href="/">
//             <Image
//               src="/Sauna_Specialist_Logo_EN.png"
//               alt="Sauna Specialist Logo"
//               width={80}
//               height={80}
//               className="w-20 h-auto"
//             />
//           </Link>
//         </div>

//         {/* Navigation */}
//         <nav className="space-x-6 hidden md:flex text-white">
//           <Link
//             className="hover:text-green-700"
//             href="/product-category/saunas"
//           >
//             Sauna
//           </Link>
//           {/* Heaters*/}
//           <div className="relative group">
//             <Link
//               className="hover:text-green-700"
//               href={`/product-category/${heatersParent?.slug ?? "heaters"}`}
//             >
//               Heater
//             </Link>

//             {heatersMenuColumns.length > 0 && (
//               <div className="absolute left-0 top-full z-50 hidden group-hover:block w-[900px] bg-white text-slate-800 shadow-xl rounded-b-md">
//                 <div className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//                   {heatersMenuColumns.map(({ child, subcategories }: any) => (
//                     <div key={child.id} className="min-w-[220px]">
//                       <Link
//                         className="block text-lg font-semibold text-slate-900 hover:text-emerald-700"
//                         href={`/product-category/${child.slug}`}
//                       >
//                         {child.name}
//                       </Link>
//                       <ul className="mt-3 space-y-2">
//                         {subcategories.map((sub: any) => (
//                           <li key={sub.id}>
//                             <Link
//                               className="text-slate-600 hover:text-emerald-700"
//                               href={`/product-category/${sub.slug}`}
//                             >
//                               {sub.name}
//                             </Link>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           <Link
//             className="hover:text-green-700"
//             href="/product-category/accessories"
//           >
//             Accessories
//           </Link>

//           {/* Sauna Parts */}
//           <div className="relative group">
//             <Link
//               className="hover:text-green-700"
//               href={`/product-category/${
//                 saunaPartsParent?.slug ?? "sauna-parts"
//               }`}
//             >
//               Sauna Parts
//             </Link>
//             {saunaPartsMenuColumns.length > 0 && (
//               <div className="absolute left-0 top-full z-50 hidden group-hover:block w-[900px] bg-white text-slate-800 shadow-xl rounded-b-md">
//                 <div className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//                   {saunaPartsMenuColumns.map(
//                     ({ child, subcategories }: any) => (
//                       <div key={child.id} className="min-w-[220px]">
//                         <Link
//                           className="block text-lg font-semibold text-slate-900 hover:text-emerald-700"
//                           href={`/product-category/${child.slug}`}
//                         >
//                           {child.name}
//                         </Link>
//                         <ul className="mt-3 space-y-2">
//                           {subcategories.map((sub: any) => (
//                             <li key={sub.id}>
//                               <Link
//                                 className="text-slate-600 hover:text-emerald-700"
//                                 href={`/product-category/${sub.slug}`}
//                               >
//                                 {sub.name}
//                               </Link>
//                             </li>
//                           ))}
//                         </ul>
//                       </div>
//                     )
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Steam room */}
//           <div className="relative group">
//             <Link
//               className="hover:text-green-700"
//               href={`/product-category/${
//                 steamRoomParent?.slug ?? "sauna-parts"
//               }`}
//             >
//               Steam room
//             </Link>
//             {steamRoomMenuColumns.length > 0 && (
//               <div className="absolute left-0 top-full z-50 hidden group-hover:block w-[900px] bg-white text-slate-800 shadow-xl rounded-b-md">
//                 <div className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//                   {steamRoomMenuColumns.map(({ child, subcategories }: any) => (
//                     <div key={child.id} className="min-w-[220px]">
//                       <Link
//                         className="block text-lg font-semibold text-slate-900 hover:text-emerald-700"
//                         href={`/product-category/${child.slug}`}
//                       >
//                         {child.name}
//                       </Link>
//                       <ul className="mt-3 space-y-2">
//                         {subcategories.map((sub: any) => (
//                           <li key={sub.id}>
//                             <Link
//                               className="text-slate-600 hover:text-emerald-700"
//                               href={`/product-category/${sub.slug}`}
//                             >
//                               {sub.name}
//                             </Link>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Hot Tubs */}
//           <div className="relative group">
//             <Link
//               className="hover:text-green-700"
//               href={`/product-category/${hotTubsParent?.slug ?? "hot-tubs"}`}
//             >
//               Hot Tubs
//             </Link>
//             {hotTubsMenuColumns.length > 0 && (
//               <div className="absolute left-0 top-full z-50 hidden group-hover:block w-[900px] bg-white text-slate-800 shadow-xl rounded-b-md">
//                 <div className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//                   {hotTubsMenuColumns.map(({ child, subcategories }: any) => (
//                     <div key={child.id} className="min-w-[220px]">
//                       <Link
//                         className="block text-lg font-semibold text-slate-900 hover:text-emerald-700"
//                         href={`/product-category/${child.slug}`}
//                       >
//                         {child.name}
//                       </Link>
//                       {/* <ul className="mt-3 space-y-2">
//                         {subcategories.map((sub: any) => (
//                           <li key={sub.id}>
//                             <Link
//                               className="text-slate-600 hover:text-emerald-700"
//                               href={`/product-category/${sub.slug}`}
//                             >
//                               {sub.name}
//                             </Link>
//                           </li>
//                         ))}
//                       </ul> */}
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           <Link className="hover:text-green-700" href="/contact">
//             Contact
//           </Link>
//         </nav>

//         {/* Icons & Cart */}
//         <div className="flex items-center space-x-4 text-white">
//           <Link aria-label="Search" className="hover:text-gray-300" href="#">
//             <Search size={20} />
//           </Link>
//           <Link aria-label="User" className="hover:text-gray-300" href="#">
//             <User size={20} />
//           </Link>
//           <Link aria-label="Cart" className="hover:text-gray-300" href="/cart">
//             <ShoppingCart size={20} />
//           </Link>
//           <Link
//             href="/cart"
//             className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-600"
//           >
//             Cart ({itemsCount})
//           </Link>
//         </div>
//       </div>
//     </header>
//   );
// }
