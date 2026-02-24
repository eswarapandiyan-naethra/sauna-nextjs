import { wcClient, wpClient } from "@/lib/wooClient";
import { Product } from "@/types/product";
import {
  getWPCategoryBySlug,
  getWPProductCategoryBySlugWithACF,
  WPCategoryWithACF,
  type WPProductCategoryWithACF,
} from "@/lib/wordpress";
import { client } from "@/lib/graphqlClient";
// Existing: get by IDs - now parallel and includes image data
export async function getCategoriesByIds(catIds: number[]) {
  const responses = await Promise.all(
    catIds.map((id) => wcClient.get(`/products/categories/${id}`))
  );
  return responses.map((response) => response.data);
}

// 🆕 Get categories by slug
export async function getCategoryBySlug(slug: string) {
  const { data } = await wcClient.get("/products/categories", {
    params: { slug },
  });
  // return data[0]; // WooCommerce returns an array
  const category = data[0];

  const showcase = category.acf?.category_video_showcase;

  // Helper function to get media URL by ID
  async function getMediaUrl(id: number) {
    if (!id) return null;
    try {
      const res = await wpClient.get(`/media/${id}`);
      return res.data?.source_url || null;
    } catch (e) {
      console.error(`Error fetching media ${id}`, e);
      return null;
    }
  }

  // If showcase section exists, resolve all video and thumbnail URLs
  if (showcase?.real_video_section) {
    const resolvedVideos = await Promise.all(
      showcase.real_video_section.map(async (item: any) => ({
        ...item,
        real_video_urls:
          typeof item.real_video_urls === "number"
            ? await getMediaUrl(item.real_video_urls)
            : item.real_video_urls?.url,
        video_real_thumbnail_image:
          typeof item.video_real_thumbnail_image === "number"
            ? await getMediaUrl(item.video_real_thumbnail_image)
            : item.video_real_thumbnail_image?.url,
      }))
    );

    category.acf.category_video_showcase.real_video_section = resolvedVideos;
  }

  return category;
}

export async function getCatBySlug(slug: string) {
  const query = `
    query GetCategoryBySlug($slug: ID!) {
      productCategory(id: $slug, idType: SLUG) {
        id
        name
        slug
        uri
        image {
          sourceUrl
        }
      }
    }
  `;

  const variables = { slug };

  const response = await client.request(query, variables);
  return response.productCategory;
}

export async function getMultipleCats(slugs: string[]) {
  const promises = slugs.map((slug) => getCatBySlug(slug));
  const results = await Promise.all(promises);

  return results.filter(Boolean);
}

// src/services/categoryService.ts

// export async function getCategoryBySlug(slug: string) {
//   const { data } = await wpClient.get(`/products/categories`, {
//     params: { slug },
//   });
//   const category = data[0];

//   const showcase = category.acf?.category_video_showcase;

//   // Helper function to get media URL by ID
//   async function getMediaUrl(id: number) {
//     if (!id) return null;
//     try {
//       const res = await wpClient.get(`/media/${id}`);
//       return res.data?.source_url || null;
//     } catch (e) {
//       console.error(`Error fetching media ${id}`, e);
//       return null;
//     }
//   }

//   // If showcase section exists, resolve all video and thumbnail URLs
//   if (showcase?.real_video_section) {
//     const resolvedVideos = await Promise.all(
//       showcase.real_video_section.map(async (item: any) => ({
//         ...item,
//         real_video_urls:
//           typeof item.real_video_urls === "number"
//             ? await getMediaUrl(item.real_video_urls)
//             : item.real_video_urls?.url,
//         video_real_thumbnail_image:
//           typeof item.video_real_thumbnail_image === "number"
//             ? await getMediaUrl(item.video_real_thumbnail_image)
//             : item.video_real_thumbnail_image?.url,
//       }))
//     );

//     category.acf.category_video_showcase.real_video_section = resolvedVideos;
//   }

//   return category;
// }

export type ProductSortOption =
  | "featured"
  | "price_asc"
  | "price_desc"
  | "date_desc";

export async function getProductsByCategory(
  categoryId: number,
  options?: { sort?: ProductSortOption; page?: number; perPage?: number }
): Promise<Product[]> {
  const orderbyMap: Record<
    ProductSortOption,
    { orderby?: string; order?: "asc" | "desc" }
  > = {
    featured: { orderby: "menu_order", order: "asc" },
    price_asc: { orderby: "price", order: "asc" },
    price_desc: { orderby: "price", order: "desc" },
    date_desc: { orderby: "date", order: "desc" },
  };

  const sort = options?.sort ?? "featured";
  const page = options?.page ?? 1;
  const perPage = options?.perPage ?? 20;
  const sortParams = orderbyMap[sort];

  const { data } = await wcClient.get("/products", {
    params: {
      category: categoryId,
      status: "publish",
      per_page: perPage,
      page,
      orderby: sortParams.orderby,
      order: sortParams.order,
    },
  });
  return data;
}

// Get featured categories as fallback
// export async function getFeaturedCategories() {
//   const { data } = await wcClient.get("/products/categories", {
//     params: { per_page: 8, parent: 0, orderby: "count", order: "desc" },
//   });
//   return data;
// }

// 🆕 Get subcategories for a given parent category ID
export async function getChildcategoriesByParent(parentCategoryId: number) {
  const { data } = await wcClient.get("/products/categories", {
    params: { parent: parentCategoryId, per_page: 100, hide_empty: false },
  });
  return data;
}

export async function getSubcategoriesByChild(childCategoryId: number) {
  const { data } = await wcClient.get("/products/categories", {
    params: { parent: childCategoryId, per_page: 100, hide_empty: false },
  });
  return data;
}

// 🆕 Get top-level categories (parent = 0)
export async function getTopLevelCategories() {
  const { data } = await wcClient.get("/products/categories", {
    params: { parent: 0, per_page: 100, hide_empty: true },
  });
  return data;
}

// 🆕 Get ACF-backed category details (from WordPress term product_cat) by slug
export async function getCategoryDetailsACFBySlug(
  slug: string
): Promise<WPCategoryWithACF | null> {
  return getWPCategoryBySlug(slug);
}

export function getVideoSection(acf: any) {
  if (!acf) return null;

  // Look for a key that includes "video_showcase"
  const key = Object.keys(acf).find((k) =>
    k.includes("category_video_showcase")
  );
  if (!key) return null;

  const section = acf[key];
  if (!section?.real_video_section) return null;

  return section;
}

export async function getSubcategoriesWithChildren(childCategoryId: number) {
  const subcategories = await getSubcategoriesByChild(childCategoryId);

  // For each subcategory, fetch its own subcategories (third level)
  const subcategoriesWithChildren = await Promise.all(
    subcategories.map(async (subcategory: any) => {
      const subSubcategories = await getSubcategoriesByChild(subcategory.id);
      return {
        ...subcategory,
        subcategories: subSubcategories,
      };
    })
  );

  return subcategoriesWithChildren;
}
