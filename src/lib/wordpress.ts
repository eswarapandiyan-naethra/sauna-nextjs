// WordPress REST API client for ACF and custom fields
import { wpClient } from "./wooClient";

export interface WPCategory {
  id: number;
  count: number;
  description: string;
  link: string;
  name: string;
  slug: string;
  taxonomy: string;
  parent: number;
  meta: Record<string, any>;
  acf: Record<string, any>; // ACF fields will be here
}

export interface WPCategoryWithACF extends WPCategory {
  acf: {
    title?: string;
    subtitle?: string;
    banner_image?: string;
    featured_image?: string;
    description?: string;
    meta_title?: string;
    meta_description?: string;
    // Add more ACF fields as needed based on your WordPress setup
    [key: string]: any;
  };
}

// WooCommerce product category (taxonomy: product_cat) with ACF
export interface WPProductCategoryWithACF extends WPCategory {
  taxonomy: "product_cat";
  acf: {
    title?: string;
    subtitle?: string;
    banner_image?: string;
    featured_image?: string;
    description?: string;
    meta_title?: string;
    meta_description?: string;
    [key: string]: any;
  };
}

/**
 * Get category by slug with ACF fields included
 * Uses WordPress REST API to get ACF data
 */
export async function getWPCategoryBySlug(
  slug: string
): Promise<WPCategoryWithACF | null> {
  try {
    // First get the category from WordPress REST API
    const { data } = await wpClient.get("/categories", {
      params: { slug, per_page: 1 },
    });

    if (!data || data.length === 0) {
      return null;
    }

    const category = data[0];

    // Get ACF fields for this category
    const acfResponse = await wpClient.get(`/categories/${category.id}`);
    const categoryWithACF = acfResponse.data;

    return {
      ...category,
      acf: categoryWithACF.acf || {},
    };
  } catch (error) {
    console.error("Error fetching category with ACF:", error);
    return null;
  }
}

/**
 * Get multiple categories with ACF fields
 */
export async function getWPCategoriesWithACF(params?: {
  parent?: number;
  per_page?: number;
  hide_empty?: boolean;
}): Promise<WPCategoryWithACF[]> {
  try {
    const { data } = await wpClient.get("/categories", {
      params: {
        per_page: params?.per_page || 100,
        parent: params?.parent || 0,
        hide_empty: params?.hide_empty || false,
        ...params,
      },
    });

    // Fetch ACF data for each category
    const categoriesWithACF = await Promise.all(
      data.map(async (category: any) => {
        try {
          const acfResponse = await wpClient.get(`/categories/${category.id}`);
          return {
            ...category,
            acf: acfResponse.data.acf || {},
          };
        } catch (error) {
          console.error(
            `Error fetching ACF for category ${category.id}:`,
            error
          );
          return {
            ...category,
            acf: {},
          };
        }
      })
    );

    return categoriesWithACF;
  } catch (error) {
    console.error("Error fetching categories with ACF:", error);
    return [];
  }
}

/**
 * Get child categories with ACF fields
 */
export async function getWPChildCategoriesWithACF(
  parentId: number
): Promise<WPCategoryWithACF[]> {
  return getWPCategoriesWithACF({
    parent: parentId,
    hide_empty: true,
  });
}

/**
 * Get WooCommerce product category (product_cat) by slug with ACF fields
 * This targets wp/v2/product_cat which exposes term ACF when ACF to REST is enabled
 */
export async function getWPProductCategoryBySlugWithACF(
  slug: string
): Promise<WPProductCategoryWithACF | null> {
  try {
    // Fetch term by slug
    const { data } = await wpClient.get("/product_cat", {
      params: { slug, per_page: 1 },
    });

    if (!data || data.length === 0) return null;

    const term = data[0];
    // Fetch single term to ensure full ACF payload
    const termResp = await wpClient.get(`/product_cat/${term.id}`);
    const full = termResp.data;

    return {
      ...full,
      taxonomy: "product_cat",
      acf: full.acf || {},
    };
  } catch (error) {
    console.error("Error fetching product_cat with ACF:", error);
    return null;
  }
}

/**
 * Get WooCommerce product categories (product_cat) list with ACF fields
 */
export async function getWPProductCategoriesWithACF(params?: {
  parent?: number;
  per_page?: number;
  hide_empty?: boolean;
}): Promise<WPProductCategoryWithACF[]> {
  try {
    const { data } = await wpClient.get("/product_cat", {
      params: {
        per_page: params?.per_page || 100,
        parent: params?.parent || 0,
        hide_empty: params?.hide_empty ?? true,
        ...params,
      },
    });

    const withAcf = await Promise.all(
      data.map(async (term: any) => {
        try {
          const termResp = await wpClient.get(`/product_cat/${term.id}`);
          return {
            ...termResp.data,
            taxonomy: "product_cat" as const,
            acf: termResp.data.acf || {},
          };
        } catch (err) {
          console.error(`Error fetching ACF for product_cat ${term.id}:`, err);
          return {
            ...term,
            taxonomy: "product_cat" as const,
            acf: {},
          } as WPProductCategoryWithACF;
        }
      })
    );

    return withAcf;
  } catch (error) {
    console.error("Error fetching product categories with ACF:", error);
    return [];
  }
}

/**
 * Get child WooCommerce product categories with ACF fields
 */
export async function getWPChildProductCategoriesWithACF(
  parentId: number
): Promise<WPProductCategoryWithACF[]> {
  return getWPProductCategoriesWithACF({ parent: parentId, hide_empty: true });
}

/**
 * Alternative method: Get category with ACF using direct ACF API
 * This might be faster if you have the ACF REST API enabled
 */
export async function getCategoryWithACFDirect(
  slug: string
): Promise<WPCategoryWithACF | null> {
  try {
    // Try direct ACF endpoint first (if enabled in WordPress)
    const { data } = await wpClient.get(`/acf/v3/categories`, {
      params: { slug },
    });

    if (data && data.length > 0) {
      return data[0];
    }

    // Fallback to regular method
    return getWPCategoryBySlug(slug);
  } catch (error) {
    // If ACF REST API is not enabled, fallback to regular method
    return getWPCategoryBySlug(slug);
  }
}
