///src/app/page.tsx

import { getHomePageById } from "@/services/PageService";
import { getMultipleCats } from "@/services/categoryService";
import { getProducts, getProductsBySlugs } from "@/services/productService";
import Footer from "@/components/ui/Footer";
import MasterBannerSection from "@/components/ui/home/MasterBannerSection";
import ShopByCategoriesSection from "@/components/ui/home/ShopByCategoriesSection";
import BestSellingSection from "@/components/ui/home/BestSellingSection";
import SummerSaleSection from "@/components/ui/home/SummerSaleSection";
import StickyBarSection from "@/components/ui/home/StickyBarSection";
import BestDealsSection from "@/components/ui/home/BestDealsSection";
import ExperienceSection from "@/components/ui/home/ExperienceSection";
import InstaReelsSection from "@/components/ui/home/InstaReelsSection";
import BlogsSection from "@/components/ui/home/BlogsSection";
import SubscribeSection from "@/components/ui/home/SubscribeSection";
export default async function Home() {
  const products = await getProducts();
  const page = await getHomePageById(70168);
  console.log("Page:", page);
  const acf = page.pagesHome || {};
  const banner = acf.mainBannerSection;
  const shopCats = acf.shopByCategories.selectCategoriesAcf?.edges || [];
  const bestSelling = acf.acfBestSelling;
  const bannerImageUrl =
    acf.mainBannerSection.homepageBannerImageUrl?.node.sourceUrl;
  const categorySlugs = shopCats.map((edge: any) => edge.node.slug);

  let categories = [];
  try {
    if (categorySlugs.length > 0) {
      categories = await getMultipleCats(categorySlugs);
    }
  } catch (e) {
    console.error("Category fetch error:", e);
  }

  // console.log("categorySlugs", categorySlugs);

  // const bestDealsProductsIds =
  //   acf.deals_section.best_selling_products_list || [];

  let bestSellingBannerUrl = "/best-indoor-outdoor-sauna-img.png";
  let bestSellingTitle = "Best Indoor & Outdoor Saunas";
  let bestSellingBannerTitle = "Our Most Popular & Best-Selling";
  let bestSellingSubcontent =
    "Discover our premium selection of indoor and outdoor saunas, heaters, and accessories now";
  let bestSellingProducts: any[] = [];

  try {
    if (bestSelling) {
      // Update text values
      bestSellingTitle =
        bestSelling.acfBestSellingSectionTitle || bestSellingTitle;

      bestSellingBannerTitle =
        bestSelling.acfBestSellingBannerTitle || bestSellingBannerTitle;

      bestSellingSubcontent =
        bestSelling.acfBestSellingBannerSubcontent || bestSellingSubcontent;

      // Banner Image
      if (bestSelling.acfBestSellingBannerImg?.node?.sourceUrl) {
        bestSellingBannerUrl =
          bestSelling.acfBestSellingBannerImg.node.sourceUrl;
      }

      // Extract edges
      const edges = bestSelling.acfBestSellingProducts?.edges || [];

      // Extract slugs
      const slugs = edges.map((item: any) => item?.node?.slug).filter(Boolean); // keep only valid slugs

      if (slugs.length > 0) {
        // Apply limit
        const limit = Number(bestSelling.acfNumberOfProducts) || slugs.length;
        const limitedSlugs = slugs.slice(0, limit);

        // Fetch full product details from GraphQL (not WC REST)
        bestSellingProducts = await getProductsBySlugs(limitedSlugs);

        // console.log("Best Selling Products:", bestSellingProducts);
      }
    }
  } catch (err) {
    console.error("Error preparing Best Selling section:", err);
  }

  // Summer Sale: resolve background image and content dynamically
  let summerSaleTitle = "SUMMER SALE UP TO 33% OFF!";
  let summerSaleContent =
    "Discover our biggest selection of cedar saunas, heaters, and accessories now";

  let summerSaleButton: { title: string; url: string; target?: string } = {
    title: "Shop Now",
    url: "#best",
    target: "_self",
  };

  let summerSaleBgUrl = "";

  try {
    const summer = acf.summerSaleSection;

    if (summer) {
      // Text
      summerSaleTitle = summer.summerSaleTitle || summerSaleTitle;
      summerSaleContent = summer.summerSaleContent || summerSaleContent;

      // Button
      if (summer.summerSaleButton) {
        summerSaleButton = {
          ...summerSaleButton,
          ...summer.summerSaleButton,
        };
      }

      // Background Image (from GraphQL)
      if (summer.summerSaleBackgroudImage?.node?.sourceUrl) {
        summerSaleBgUrl = summer.summerSaleBackgroudImage.node.sourceUrl;
      }
    }
  } catch (err) {
    console.error("Error preparing Summer Sale section:", err);
  }

  // Experience: resolve background image and content dynamically
  let experienceTitle = "The Original Sauna Experience";
  let experienceContent =
    "For generations, Finns have used steam and stone to restore body and mind. We honor that legacy with thoughtful design and lasting craftsmanship.";
  let experienceButton: { title: string; url: string; target?: string } = {
    title: "Meet the Sauna Specialist Team",
    url: "#",
    target: "_self",
  };
  let experienceBgUrl = "";
  try {
    const exp = acf.saunaExperienceSection;
    if (exp) {
      experienceTitle = exp.saunaExperienceTitle || experienceTitle;
      experienceContent = exp.saunaExperienceContent || experienceContent;
      if (exp.saunaExperienceButton) {
        experienceButton = {
          ...experienceButton,
          ...exp.saunaExperienceButton,
        };
      }
      if (exp.saunaExperienceBackgroudImage.node?.sourceUrl) {
        experienceBgUrl = exp.saunaExperienceBackgroudImage.node.sourceUrl;
      }
    }
  } catch (err) {
    console.error("Error preparing Experience section:", err);
  }

  // Blogs & Guides: resolve posts and content dynamically
  const blogHome = acf.blogHomeSection || {};

  const blogTitle = blogHome.blogSectionTitle || "Sauna Tips & Guides";
  const seeAll = blogHome.seeAllBlogs || {};

  const featuredSlug =
    blogHome.blogFeaturedPost?.edges?.[0]?.node?.slug || null;

  const listGuids =
    blogHome.blogPostsList?.edges?.map((e: any) => e.node.guid) || [];

  const blogReadMoreFeatured = blogHome.blogReadMoreText || "Read more";

  const blogReadMoreList = blogHome.blogReadMoreTextSec || "Read more";

  const fetchFeaturedPost = async (slug: string) => {
    const query = `
    query FeaturedPost($slug: String!) {
      postBy(slug: $slug) {
        id
        slug
        title
        excerpt
        date
        link
        featuredImage {
          node {
            sourceUrl
          }
        }
      }
    }
  `;

    const response = await fetch(process.env.NEXT_PUBLIC_WP_GRAPHQL_URL!, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables: { slug } }),
    });

    // console.log("Featured Post:", response);

    const json = await response.json();
    return json.data?.postBy || null;
  };

  const fetchPostByGuid = async (guid: string) => {
    // Extract numeric ID from guid
    const match = guid.match(/p=(\d+)/);
    const databaseId = match ? parseInt(match[1], 10) : null;

    if (!databaseId) return null;

    const query = `
    query PostById($id: Int!) {
      postBy(postId: $id) {
        id
        slug
        title
        excerpt
        date
        link
        featuredImage {
          node {
            sourceUrl
          }
        }
      }
    }
  `;

    const response = await fetch(process.env.NEXT_PUBLIC_WP_GRAPHQL_URL!, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables: { id: databaseId } }),
    });

    const json = await response.json();

    return json.data?.postBy || null;
  };

  let featuredPost = null;
  let listPosts: any[] = [];

  try {
    // Featured post (slug)
    if (featuredSlug) {
      featuredPost = await fetchFeaturedPost(featuredSlug);
    }

    // List posts (GUID)
    if (listGuids.length > 0) {
      const posts = await Promise.all(
        listGuids.map((guid: string) => fetchPostByGuid(guid).catch(() => null))
      );

      listPosts = posts.filter(Boolean);
    }
  } catch (err) {
    console.error("Error fetching blog section:", err);
  }

  const safeFeaturedPost = featuredPost
    ? {
        id: featuredPost.id,
        title: featuredPost.title,
        excerpt: featuredPost.excerpt,
        link: featuredPost.link,
        date: featuredPost.date,
        image: featuredPost?.featuredImage?.node?.sourceUrl || "",
      }
    : null;

  const safeListPosts = listPosts.map((post) => ({
    id: post.id,
    title: post.title,
    excerpt: post.excerpt,
    link: post.link,
    date: post.date,
    image: post?.featuredImage?.node?.sourceUrl || "",
  }));

  const deals = acf.dealsSection;
  let bestDealsProducts: any[] = [];
  let dealsSectionHeading = "Black Friday Sale";
  let dealsSectionDescription =
    "Find your perfect Barrel Sauna and enjoy <b>Free Shipping across Canada</b> <br/>during our Black Friday Sale.\r\n";

  try {
    if (deals) {
      // Update text values
      dealsSectionHeading = deals.dealsSectionHeading || dealsSectionHeading;

      dealsSectionDescription =
        deals.dealsSectionDescription || dealsSectionDescription;

      // Extract edges
      const edges = deals.bestSellingProductsList?.edges || [];

      // Extract slugs
      const slugs = edges.map((item: any) => item?.node?.slug).filter(Boolean); // keep only valid slugs

      if (slugs.length > 0) {
        // Apply limit
        const limit = Number(deals.acfNumberOfProducts) || slugs.length;
        const limitedSlugs = slugs.slice(0, limit);

        // Fetch full product details from GraphQL (not WC REST)
        bestDealsProducts = await getProductsBySlugs(limitedSlugs);

        // console.log("Best Selling Products:", bestSellingProducts);
      }
    }
  } catch (err) {
    console.error("Error preparing Best Deals section:", err);
  }

  // Video section: Parse ACF home_selected_category_videos
  const rawReels = Array.isArray(acf.homeSelectedCategoryVideos)
    ? acf.homeSelectedCategoryVideos
    : [];

  const instaReelsItems = rawReels
    .filter((item: any) =>
      Array.isArray(item?.forSlider)
        ? item.forSlider.includes("select for slider")
        : true
    )
    .map((item: any, index: number) => {
      const thumbnail = item.videoRealThumbnailImage?.node?.sourceUrl || "";
      const videoUrl =
        item.realVideoUrls?.node?.sourceUrl ||
        item.realVideoUrls?.node?.mediaItemUrl ||
        "";

      const link = item.linkForVideoCategory || {};

      return {
        id: `${item.realVideoUrls?.node?.id ?? "video"}-${index}`,
        videoUrl,
        thumbnailUrl: thumbnail,
        link: {
          title: link.title || "",
          url: link.url || "#",
          target: link.target || "_self",
        },
      };
    })
    .filter((item: any) => item.videoUrl);

  return (
    <>
      {/* Master banner */}
      <MasterBannerSection bannerImageUrl={bannerImageUrl} banner={banner} />
      {/* acf sticky bar */}
      {(() => {
        const sticky = acf?.acfStickyBar || {};

        // Extract only option objects (ignore fieldGroupName)
        const stickyItems = Object.values(sticky)
          .filter((item: any) => typeof item === "object" && item !== null)
          .map((item: any) => ({
            title: item.title,
            url: item.url,
            target: item.target || "_self",
          }));

        return <StickyBarSection items={stickyItems} />;
      })()}

      {/* Shop by Categories */}
      <ShopByCategoriesSection categories={categories} />

      {/* Best Selling */}
      <BestSellingSection
        products={bestSellingProducts}
        title={bestSellingTitle}
        bannerTitle={bestSellingBannerTitle}
        subcontent={bestSellingSubcontent}
        bannerUrl={bestSellingBannerUrl}
      />

      {/* Summer Sale */}
      <SummerSaleSection
        title={summerSaleTitle}
        content={summerSaleContent}
        button={summerSaleButton}
        backgroundUrl={summerSaleBgUrl}
      />
      {(() => {
        const sticky = acf?.acfStickyBarUnderSummer || {};

        // Extract only option objects (ignore fieldGroupName)
        const stickyItems = Object.values(sticky)
          .filter((item: any) => typeof item === "object" && item !== null)
          .map((item: any) => ({
            title: item.title,
            url: item.url,
            target: item.target || "_self",
          }));

        return <StickyBarSection items={stickyItems} />;
      })()}
      {/* Best Deals */}
      <BestDealsSection
        products={bestDealsProducts}
        title={dealsSectionHeading}
        subcontent={dealsSectionDescription}
      />
      {/* Experience */}
      <ExperienceSection
        title={experienceTitle}
        content={experienceContent}
        button={experienceButton}
        backgroundUrl={experienceBgUrl}
      />
      <InstaReelsSection items={instaReelsItems} />
      <section className="py-12 bg-[#d9e9e3]" id="reviews">
        <div className="container-fluid mx-auto px-4 md:px-10">
          <div className="text-center mb-8">
            <h2 className="font-semibold md:text-[30px] text-[20px]">
              What Our Loyal Customers Say About Us
            </h2>
            <p className="text-[#004346] text-[18px] pt-4 pb-4">
              We take pride in every sauna we build and in making sure you’re
              <br />
              completely satisfied
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 [&_h4]:text-[16px] [&_h4]:pb-1">
            <article className="rounded-xl p-4 bg-white/70 ring-1 ring-emerald-200 shadow-card">
              <div className="flex items-center gap-3 pb-1">
                <div className="h-9 w-9 rounded-full bg-emerald-100 grid place-items-center text-slate-700 font-semibold">
                  C
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-[16px]">
                    Chris Bumstead <span className="align-middle ml-1">🇺🇸</span>
                  </p>
                  <div className="text-amber-500 leading-none text-xl">
                    ★★★★★
                  </div>
                </div>
              </div>
              <h4 className="mt-3 font-semibold text-sm">Great product</h4>
              <p className="mt-1 text-[14px] text-slate-600">
                Have had sauna for 2 yrs. Used hundreds of times. Taken apart
                and moved. Went back together really well. Have the sensor low
                so temp can get to 210.
              </p>
            </article>
            <article className="rounded-xl p-4 bg-white/70 ring-1 ring-emerald-200 shadow-card">
              <div className="flex items-center gap-3 pb-1">
                <div className="h-9 w-9 rounded-full bg-emerald-100 grid place-items-center text-slate-700 font-semibold">
                  C
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-[16px]">
                    Chris Bumstead <span className="align-middle ml-1">🇺🇸</span>
                  </p>
                  <div className="text-amber-500 leading-none text-xl">
                    ★★★★★
                  </div>
                </div>
              </div>
              <h4 className="mt-3 font-semibold text-sm">Great product</h4>
              <p className="mt-1 text-slate-600 text-[14px]">
                Have had sauna for 2 yrs. Used hundreds of times. Taken apart
                and moved. Went back together really well. Have the sensor low
                so temp can get to 210.
              </p>
            </article>
            <article className="rounded-xl p-4 bg-white/70 ring-1 ring-emerald-200 shadow-card">
              <div className="flex items-center gap-3 pb-1">
                <div className="h-9 w-9 rounded-full bg-emerald-100 grid place-items-center text-slate-700 font-semibold">
                  C
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-[16px]">
                    Chris Bumstead <span className="align-middle ml-1">🇺🇸</span>
                  </p>
                  <div className="text-amber-500 leading-none text-xl">
                    ★★★★★
                  </div>
                </div>
              </div>
              <h4 className="mt-3 font-semibold text-sm">Great product</h4>
              <p className="mt-1 text-[14px] text-slate-600">
                Have had sauna for 2 yrs. Used hundreds of times. Taken apart
                and moved. Went back together really well. Have the sensor low
                so temp can get to 210.
              </p>
            </article>
            <article className="rounded-xl p-4 bg-white/70 ring-1 ring-emerald-200 shadow-card">
              <div className="flex items-center gap-3 pb-1">
                <div className="h-9 w-9 rounded-full bg-emerald-100 grid place-items-center text-slate-700 font-semibold">
                  C
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-[16px]">
                    Chris Bumstead <span className="align-middle ml-1">🇺🇸</span>
                  </p>
                  <div className="text-amber-500 leading-none text-xl">
                    ★★★★★
                  </div>
                </div>
              </div>
              <h4 className="mt-3 font-semibold text-sm">Great product</h4>
              <p className="mt-1 text-[14px] text-slate-600">
                Have had sauna for 2 yrs. Used hundreds of times. Taken apart
                and moved. Went back together really well. Have the sensor low
                so temp can get to 210.
              </p>
            </article>
            <article className="rounded-xl p-4 bg-white/70 ring-1 ring-emerald-200 shadow-card">
              <div className="flex items-center gap-3 pb-1">
                <div className="h-9 w-9 rounded-full bg-emerald-100 grid place-items-center text-slate-700 font-semibold">
                  C
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-[16px]">
                    Chris Bumstead <span className="align-middle ml-1">🇺🇸</span>
                  </p>
                  <div className="text-amber-500 leading-none text-xl">
                    ★★★★★
                  </div>
                </div>
              </div>
              <h4 className="mt-3 font-semibold text-sm">Great product</h4>
              <p className="mt-1 text-[14px] text-slate-600">
                Have had sauna for 2 yrs. Used hundreds of times. Taken apart
                and moved. Went back together really well. Have the sensor low
                so temp can get to 210.
              </p>
            </article>
            <article className="rounded-xl p-4 bg-white/70 ring-1 ring-emerald-200 shadow-card">
              <div className="flex items-center gap-3 pb-1">
                <div className="h-9 w-9 rounded-full bg-emerald-100 grid place-items-center text-slate-700 font-semibold">
                  C
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-[16px]">
                    Chris Bumstead <span className="align-middle ml-1">🇺🇸</span>
                  </p>
                  <div className="text-amber-500 leading-none text-xl">
                    ★★★★★
                  </div>
                </div>
              </div>
              <h4 className="mt-3 font-semibold text-sm">Great product</h4>
              <p className="mt-1 text-[14px] text-slate-600">
                Have had sauna for 2 yrs. Used hundreds of times. Taken apart
                and moved. Went back together really well. Have the sensor low
                so temp can get to 210.
              </p>
            </article>
          </div>
        </div>
      </section>
      {/* Blogs & Guides (dynamic) */}
      <BlogsSection
        title={blogTitle}
        seeAll={seeAll}
        featuredPost={safeFeaturedPost}
        listPosts={safeListPosts}
        readMoreFeatured={blogReadMoreFeatured}
        readMoreList={blogReadMoreList}
      />
      {/* Subscribe */}
      <SubscribeSection />

      <Footer />
    </>
  );
}
