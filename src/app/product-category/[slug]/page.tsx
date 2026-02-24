import {
  getCategoryBySlug,
  getProductsByCategory,
  getChildcategoriesByParent,
  ProductSortOption,
  getCategoryDetailsACFBySlug,
  getVideoSection,
} from "@/services/categoryService";
import Image from "next/image";
// subcategory grid removed as per requirement
import { Product } from "@/types/product";
import Announcement from "@/components/ui/AnnouncementSection";
import ProductCard from "@/components/product/productCard";
// import CategoryCard from "@/components/product/categoryCard";
import SortControl from "./SortControl";
import ClientCategorySection from "@/app/product-category/[slug]/ClientCategorySection";
import DynamicCategorySection from "@/app/product-category/[slug]/DynamicCategorySection";
import SubscribeSection from "@/components/ui/home/SubscribeSection";
import Footer from "@/components/ui/Footer";
import CategoryVideoSection from "./CategoryVideoSection";

interface Props {
  params: { slug: string };
}

export default async function ProductCategoryPage({ params }: Props) {
  const { slug } = await params;
  // Sort will be handled by a client component using query params; default here
  const sortParam: ProductSortOption = "featured";
  // console.log("Slug", slug);

  // First, get the category to ensure it exists
  const category = await getCategoryBySlug(slug);
  // console.log("category acf", category.acf);
  // console.log("category_video_showcase", category.acf.category_video_showcase);
  // console.log(
  //   "video showcase",
  //   category.acf.category_video_showcase.real_video_section
  // );

  if (!category) {
    return (
      <div className="text-center py-20 text-red-600">Category not found</div>
    );
  }

  const videoSection = getVideoSection(category.acf);

  // Fetch products and subcategories in parallel for better performance
  const [products, subcategories] = await Promise.all([
    getProductsByCategory(category.id, {
      sort: sortParam,
    }),
    getChildcategoriesByParent(category.id).catch(() => []), // Gracefully handle errors
  ]);

  // console.log(products);
  // console.log(subcategories);

  return (
    <div className="font-display text-slate-800 antialiased bg-white">
      {/* <Announcement />
      <Header /> */}

      <section className="py-10">
        <div className="w-full max-w-[1400px] mx-auto px-4">
          <div className="text-center">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold">
              Premium Collections
            </span>
            <h2 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight">
              OUR {category.name.toUpperCase()} COLLECTIONS
            </h2>
            <p className="mt-2 text-slate-600 max-w-2xl mx-auto pb-4">
              {category.description}
            </p>
          </div>
          <DynamicCategorySection
            parentCategoryId={category.id}
            initialProducts={products}
            initialSubcategories={subcategories}
          />
        </div>
      </section>
      {/*Hero banner section */}
      <section className="relative">
        <div className="container-fluid mx-auto px-4 md:px-10">
          <div className="absolute inset-0 z-0">
            <div className="relative h-full w-full">
              <Image
                alt="Hero"
                src="https://www.sauna.ca/wp-content/uploads/2022/01/Harvia_bucket-ladle-set_SAC10111_f11-1024x667-1.png"
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
          <div className="container mx-auto container-max px-4 relative z-10">
            <div className="py-20 md:py-28 lg:py-36 px-8 text-white">
              <h1 className="font-normal leading-tight mb-4 pb-4 leading-[70px] anton-font md:text-[64px] text-[30px]">
                SUMMER SALE
                <br />
                UP TO 33% OFF!
              </h1>
              <div className="flex flex-wrap gap-3">
                <a
                  className="inline-flex items-center uppercase gap-2 px-5 py-3 rounded-md bg-white hover:bg-brand-dark text-black font-semibold w-[420px] justify-center mt-6"
                  href="#categories"
                >
                  Shop Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="pb-6 bg-[#f5f5f5] pt-14" id="types">
        <div className="container-fluid mx-auto px-4 [&_p]:py-2 md:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block px-3 py-1 rounded-full bg-green-700 text-white text-xs font-semibold">
              Sauna Variants
            </span>
            <h2 className="mt-3 md:text-[30px] text-[20px] font-semibold">
              What are the types of Sauna we offer?
            </h2>
            <p className="mt-2 text-slate-600 pt-2 pb-1">
              Outdoor saunas have been cherished for centuries, especially in
              colder climates.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="bg-white rounded-xl overflow-hidden ring-1 ring-slate-200">
              <div className="relative h-72 w-full">
                <Image
                  alt="Traditional"
                  src="https://www.sauna.ca/wp-content/uploads/2022/01/Harvia_bucket-ladle-set_SAC10111_f11-1024x667-1.png"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-[20px]">
                  Traditional Saunas
                </h3>
                <p className="text-sm text-black mt-1">
                  Classic dry saunas with wood or electric heat — customizable
                  warmth for an authentic experience, indoors or outdoors.
                </p>
                <a
                  className="mt-3 inline-flex items-center gap-2 text-green-700 font-semibold text-[16px] uppercase"
                  href="#"
                >
                  Explore Traditional Sauna{" "}
                  <i className="fa-solid fa-arrow-right-long"></i>
                </a>
              </div>
            </article>
            <article className="bg-white rounded-xl overflow-hidden ring-1 ring-slate-200">
              <div className="relative h-72 w-full">
                <Image
                  alt="Traditional"
                  src="https://www.sauna.ca/wp-content/uploads/2022/01/Harvia_bucket-ladle-set_SAC10111_f11-1024x667-1.png"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-[20px]">Barrel Saunas</h3>
                <p className="text-sm text-black mt-1">
                  Rustic outdoor saunas with a unique barrel shape for better
                  air flow and faster, even heating. A stylish choice.
                </p>
                <a
                  className="mt-3 inline-flex items-center gap-2 text-green-700 font-semibold text-[16px] uppercase"
                  href="#"
                >
                  Explore Barrel Sauna{" "}
                  <i className="fa-solid fa-arrow-right-long"></i>
                </a>
              </div>
            </article>
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-white rounded-xl overflow-hidden ring-1 ring-slate-200">
              <div className="relative h-72 w-full">
                <Image
                  alt="Traditional"
                  src="https://www.sauna.ca/wp-content/uploads/2022/01/Harvia_bucket-ladle-set_SAC10111_f11-1024x667-1.png"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-[20px]">Infrared Saunas</h3>
                <p className="text-sm text-black mt-1">
                  Infrared gently warms the body with lower, more comfortable
                  heat and more modern features.
                </p>
                <a
                  className="mt-3 inline-flex items-center gap-2 text-green-700 font-semibold text-[16px] uppercase"
                  href="#"
                >
                  Explore Infrared Sauna{" "}
                  <i className="fa-solid fa-arrow-right-long"></i>
                </a>
              </div>
            </article>
            <article className="bg-white rounded-xl overflow-hidden ring-1 ring-slate-200">
              <div className="relative h-72 w-full">
                <Image
                  alt="Traditional"
                  src="https://www.sauna.ca/wp-content/uploads/2022/01/Harvia_bucket-ladle-set_SAC10111_f11-1024x667-1.png"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-[20px]">Cabin Saunas</h3>
                <p className="text-sm text-black mt-1">
                  Spacious, durable saunas with Scandinavian charm, perfect for
                  families or groups.
                </p>
                <a
                  className="mt-3 inline-flex items-center gap-2 text-green-700 font-semibold text-[16px] uppercase"
                  href="#"
                >
                  Explore Cabin Sauna{" "}
                  <i className="fa-solid fa-arrow-right-long"></i>
                </a>
              </div>
            </article>
            <article className="bg-white rounded-xl overflow-hidden ring-1 ring-slate-200">
              <div className="relative h-72 w-full">
                <Image
                  alt="Traditional"
                  src="https://www.sauna.ca/wp-content/uploads/2022/01/Harvia_bucket-ladle-set_SAC10111_f11-1024x667-1.png"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-[20px]">Luxury Saunas</h3>
                <p className="text-sm text-black mt-1">
                  Premium builds with elegant design and advanced features, the
                  best in comfort and style.
                </p>
                <a
                  className="mt-3 inline-flex items-center gap-2 text-green-700 font-semibold text-[16px] uppercase"
                  href="#"
                >
                  Explore Luxury Sauna{" "}
                  <i className="fa-solid fa-arrow-right-long"></i>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="container-fluid bg-[#f5f5f5] mx-auto px-4 md:px-10 py-10 [&_h4]:text-[20px] [&_p]:text-black">
        <div className="text-center mb-8">
          <span className="inline-block bg-green-700 text-white text-xs px-3 py-1 rounded-full mb-2">
            Sauna Tips
          </span>
          <h2 className="text-[20px] md:text-[30px] font-semibold mb-2">
            How to choose the perfect Indoor Sauna?
          </h2>
          <p className="text-gray-600">
            Outdoor saunas have been cherished for centuries, especially in
            colder climates.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md">
            <div className="relative w-full h-60">
              <Image
                alt="Size & Capacity"
                src="https://www.sauna.ca/wp-content/uploads/2022/01/Harvia_bucket-ladle-set_SAC10111_f11-1024x667-1.png"
                fill
                className="rounded-t-md rounded-b-none object-cover"
              />
            </div>

            <div className="p-6">
              <h4 className="font-semibold mb-2">Size & Capacity</h4>
              <p className="text-gray-600 text-sm">
                Pick a size that fits your needs from cozy two-person saunas to
                larger family models.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md">
            <div className="relative w-full h-60">
              <Image
                alt="Size & Capacity"
                src="https://www.sauna.ca/wp-content/uploads/2022/01/Harvia_bucket-ladle-set_SAC10111_f11-1024x667-1.png"
                fill
                className="rounded-t-md rounded-b-none object-cover"
              />
            </div>

            <div className="p-6">
              <h4 className="font-semibold mb-2">Location</h4>
              <p className="text-gray-600 text-sm">
                Indoor saunas offer privacy access, while outdoor saunas connect
                you with nature.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md">
            <div className="relative w-full h-60">
              <Image
                alt="Size & Capacity"
                src="https://www.sauna.ca/wp-content/uploads/2022/01/Harvia_bucket-ladle-set_SAC10111_f11-1024x667-1.png"
                fill
                className="rounded-t-md rounded-b-none object-cover"
              />
            </div>

            <div className="p-6">
              <h4 className="font-semibold mb-2">Budget</h4>
              <p className="text-gray-600 text-sm">
                Set your budget. Investing in better materials means your sauna
                will last longer.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="container-fluid bg-[#f5f5f5] mx-auto px-4 md:px-10 py-10">
        <div className="text-center mb-8">
          <span className="inline-block bg-green-700 text-white text-xs px-3 py-1 rounded-full mb-2">
            Sauna Benefits
          </span>
          <h2 className="text-[20px] md:text-[30px] font-semibold mb-2">
            What are the benefits of an Indoor Sauna?
          </h2>
          <p className="text-gray-600 pt-2 pb-1">
            Outdoor saunas have been cherished for centuries, especially in
            colder climates.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border p-6 flex items-start gap-4">
            <div className="text-green-600 text-2xl bg-[#f7f7db] rounded-[10px] p-1">
              😊
            </div>
            <div>
              <h4 className="font-semibold mb-1">Stress Relief</h4>
              <p className="text-gray-600 text-sm">
                Step into soothing heat that helps calm your mind and relax
                tense muscles. An indoor sauna offers a quiet escape right in
                your home.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-lg border p-6 flex items-start gap-4">
            <div className="text-green-600 text-2xl bg-[#3f99491f] rounded-[10px] p-1">
              🌿
            </div>
            <div>
              <h4 className="font-semibold mb-1">Nature Connection</h4>
              <p className="text-gray-600 text-sm">
                Enjoy the beauty and scent of real cedar without leaving the
                house. Indoor saunas bring a natural, grounding experience into
                everyday life.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-lg border p-6 flex items-start gap-4">
            <div className="text-green-600 text-2xl bg-[#ff878724] rounded-[10px] p-1">
              💓
            </div>
            <div>
              <h4 className="font-semibold mb-1">Better Circulation</h4>
              <p className="text-gray-600 text-sm">
                Sauna warmth naturally boosts blood flow, helping your body
                recover faster. It’s a gentle way to support heart health and
                muscle recovery.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-lg border p-6 flex items-start gap-4">
            <div className="text-green-600 text-2xl bg-[#ff87e72e] rounded-[10px] p-1">
              🧠
            </div>
            <div>
              <h4 className="font-semibold mb-1">Mental Wellness</h4>
              <p className="text-gray-600 text-sm">
                Regular sauna use can lift your mood and support mental clarity.
                It’s a simple ritual that helps reduce anxiety and improve
                sleep.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-[#F5F5F5] px-4 pt-10 pb-16">
        <div className="md:flex container-fluid mx-auto px-4 md:px-10 md:gap-8 items-center">
          <div className="md:w-1/2 mb-6 md:mb-0">
            <div className="relative w-full md:h-[520px] h-64">
              <Image
                alt="Sauna pouring water"
                src="https://www.sauna.ca/wp-content/uploads/2022/01/Harvia_bucket-ladle-set_SAC10111_f11-1024x667-1.png"
                fill
                className="rounded-md object-cover"
              />
            </div>
          </div>
          <div className="md:w-1/2">
            <span className="inline-block bg-green-700 text-white text-xs px-3 py-1 rounded-full mb-2">
              Our Products
            </span>
            <h2 className="text-[20px] md:text-[30px] font-semibold mb-4">
              Why choose our Indoor Saunas?
            </h2>
            <p className="text-gray-600 mb-6">
              Crafted for lasting quality and unique features, giving you a
              timeless way to pause, unwind, and refocus.
            </p>
            <div className="space-y-4 [&_h4]:text-[20px] [&_p]:text-black">
              <div className="flex items-start gap-4 bg-white rounded-lg border p-4 border">
                <div className="text-green-600 text-2xl bg-[#cacaff] rounded-[10px] p-1">
                  💎
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Premium Materials</h4>
                  <p className="text-gray-600 text-sm">
                    Built with carefully selected Scandinavian wood for beauty
                    and durability, timeless craftsmanship in every detail.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-white rounded-lg shadow-sm p-4 border">
                <div className="text-green-600 text-2xl bg-[#ffe4cc] rounded-[10px] p-1">
                  🏠
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Design Excellence</h4>
                  <p className="text-gray-600 text-sm">
                    A perfect blend of form and function, with thoughtful
                    details that create a luxurious, immersive spa experience.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-white rounded-lg shadow-sm p-4 border">
                <div className="text-green-600 text-2xl bg-[#e2e3ff] rounded-[10px] p-1">
                  ✔️
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Safety Measures</h4>
                  <p className="text-gray-600 text-sm">
                    Advanced safety features and precise controls ensure peace
                    of mind and reliable comfort every time you relax.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* category video section */}
      {/* <section className="bg-[#FCFAF8] rounded-lg pt-12 pb-6">
        <div className=" px-4 text-center mb-2">
          <h2 className="text-[20px] md:text-[30px] font-bold mb-2">
            Inside Our Workshop
          </h2>
          <p className="text-black pt-4 pb-6">
            Take a look inside our workshop and watch how our
            <br />
            team building each sauna with care and precision.
          </p>
        </div>
        <div className="container-fluid mx-auto px-4 md:px-10 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center [&_i]:pl-1 [&_p]:uppercase [&_p]:font-semibold [&_p]:text-base [&_p]:pt-3 p-10 md:p-4 lg:p-4">
            <div>
          <video class="aspect-[4/6] w-auto lg:w-full object-cover mx-auto" controls=""><source src="https://www.sauna.ca/videos/videoplayback.mp4" type="video/mp4"> Your browser does not support the video tag.</video>
          <p className="flex items-center gap-2 text-gray-700 underline">Custom-build sauna <i className="fa-solid fa-arrow-right-long"></i></p>
        </div>
            <div>
              <video
                className="aspect-[4/6] w-auto lg:w-full object-cover mx-auto rounded-md"
                controls
              >
                <source
                  src="https://www.sauna.ca/videos/videoplayback.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>

              <p className="flex items-center gap-2 text-gray-700 underline mt-2">
                Custom-build sauna
                <i className="fa-solid fa-arrow-right-long"></i>
              </p>
            </div>

            <div>
          <video class="aspect-[4/6] w-auto lg:w-full object-cover mx-auto" controls=""><source src="https://www.sauna.ca/videos/videoplayback.mp4" type="video/mp4"> Your browser does not support the video tag.</video>
          <p className="flex items-center gap-2 text-gray-700 underline">Explore Outdoor Saunas <i className="fa-solid fa-arrow-right-long"></i></p>
        </div>
            <div>
              <video
                className="aspect-[4/6] w-auto lg:w-full object-cover mx-auto rounded-md"
                controls
              >
                <source
                  src="https://www.sauna.ca/videos/videoplayback.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>

              <p className="flex items-center gap-2 text-gray-700 underline mt-2">
                Custom-build sauna
                <i className="fa-solid fa-arrow-right-long"></i>
              </p>
            </div>

            <div>
          <video class="aspect-[4/6] w-auto lg:w-full object-cover mx-auto" controls=""><source src="https://www.sauna.ca/videos/videoplayback.mp4" type="video/mp4"> Your browser does not support the video tag.</video>
          <p className="flex items-center gap-2 text-gray-700 underline">HOW WE SKETCH SAUNA <i className="fa-solid fa-arrow-right-long"></i></p>
        </div>
            <div>
              <video
                className="aspect-[4/6] w-auto lg:w-full object-cover mx-auto rounded-md"
                controls
              >
                <source
                  src="https://www.sauna.ca/videos/videoplayback.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>

              <p className="flex items-center gap-2 text-gray-700 underline mt-2">
                Custom-build sauna
                <i className="fa-solid fa-arrow-right-long"></i>
              </p>
            </div>

            <div>
          <video class="aspect-[4/6] w-auto lg:w-full object-cover mx-auto" controls=""><source src="https://www.sauna.ca/videos/videoplayback.mp4" type="video/mp4"> Your browser does not support the video tag.</video>
          <p className="flex items-center gap-2 text-gray-700 underline">Feel the Heat <i className="fa-solid fa-arrow-right-long"></i></p>
        </div>
            <div>
              <video
                className="aspect-[4/6] w-auto lg:w-full object-cover mx-auto rounded-md"
                controls
              >
                <source
                  src="https://www.sauna.ca/videos/videoplayback.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>

              <p className="flex items-center gap-2 text-gray-700 underline mt-2">
                Custom-build sauna
                <i className="fa-solid fa-arrow-right-long"></i>
              </p>
            </div>
          </div>
        </div>
      </section> */}
      <CategoryVideoSection data={videoSection} />
      <section className="container-fluid mx-auto px-4 md:px-10 pb-16 pt-14">
        <div className="text-center">
          <span className="inline-flex items-center justify-center rounded-full bg-green-900 w-[58px] h-[32px] text-sm text-white">
            FAQs
          </span>
          <h2 className="mt-4 text-[20px] md:text-[30px] font-semibold leading-tight pb-4">
            Frequently asked questions
          </h2>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 [&_details]:rounded-[16px]">
          <details className="group rounded-xl border border-gray-200 bg-[#f5f5f5] p-4">
            <summary className="flex cursor-pointer list-none items-center justify-between text-[18px] font-medium">
              Can I install a DIY sauna kit by myself?
              <span className="ml-4 text-gray-400 group-open:rotate-180 transition">
                ▾
              </span>
            </summary>
            <p className="mt-2 text-sm text-black-600">
              Yes. Our kits are designed for straightforward assembly with basic
              tools.
            </p>
          </details>
          <details className="group rounded-xl border border-gray-200 bg-[#f5f5f5] p-4">
            <summary className="flex cursor-pointer list-none items-center justify-between text-[18px] font-medium">
              Can I install my sauna kits outdoors?
              <span className="ml-4 text-gray-400 group-open:rotate-180 transition">
                ▾
              </span>
            </summary>
            <p className="mt-2 text-sm text-black-600">
              Absolutely—choose weatherproof options and recommended roof
              treatments.
            </p>
          </details>
          <details className="group rounded-xl border border-gray-200 bg-[#f5f5f5] p-4">
            <summary className="flex cursor-pointer list-none items-center justify-between text-[18px] font-medium">
              Do I need a frame before installing the kit?
              <span className="ml-4 text-gray-400 group-open:rotate-180 transition">
                ▾
              </span>
            </summary>
            <p className="mt-2 text-sm text-black-600">
              No separate framing is needed; panels include structural support.
            </p>
          </details>
          <details className="group rounded-xl border border-gray-200 bg-[#f5f5f5] p-4">
            <summary className="flex cursor-pointer list-none items-center justify-between text-[18px] font-medium">
              What heater size do I need?
              <span className="ml-4 text-gray-400 group-open:rotate-180 transition">
                ▾
              </span>
            </summary>
            <p className="mt-2 text-sm text-black-600">
              Yes, we ship across Canada and the USA with reliable carriers.
            </p>
          </details>
          <details className="group rounded-xl border border-gray-200 bg-[#f5f5f5] p-4">
            <summary className="flex cursor-pointer list-none items-center justify-between text-[18px] font-medium">
              Are doors and heaters included in the price?
              <span className="ml-4 text-gray-400 group-open:rotate-180 transition">
                ▾
              </span>
            </summary>
            <p className="mt-2 text-sm text-black-600">
              Match heater kW to room volume; we suggest sizes during checkout.
            </p>
          </details>
          <details className="group rounded-xl border border-gray-200 bg-[#f5f5f5] p-4">
            <summary className="flex cursor-pointer list-none items-center justify-between text-[18px] font-medium">
              Can I pour water on electric sauna heaters?
              <span className="ml-4 text-gray-400 group-open:rotate-180 transition">
                ▾
              </span>
            </summary>
            <p className="mt-2 text-sm text-black-600">
              Core kits include panels and benches; heaters and doors are
              optional.
            </p>
          </details>
          <details className="group rounded-xl border border-gray-200 bg-[#f5f5f5] p-4">
            <summary className="flex cursor-pointer list-none items-center justify-between text-[18px] font-medium">
              Do you ship to Canada and the USA?
              <span className="ml-4 text-gray-400 group-open:rotate-180 transition">
                ▾
              </span>
            </summary>
            <p className="mt-2 text-sm text-black-600">
              Yes, we ship across Canada and the USA with reliable carriers.
            </p>
          </details>
          <details className="group rounded-xl border border-gray-200 bg-[#f5f5f5] p-4">
            <summary className="flex cursor-pointer list-none items-center justify-between text-[18px] font-medium">
              Which should I pick clear vs. knotty cedar?
              <span className="ml-4 text-gray-400 group-open:rotate-180 transition">
                ▾
              </span>
            </summary>
            <p className="mt-2 text-sm text-black-600">
              Yes, we ship across Canada and the USA with reliable carriers.
            </p>
          </details>
        </div>
      </section>
      <SubscribeSection />
      <Footer />
    </div>
  );
}
