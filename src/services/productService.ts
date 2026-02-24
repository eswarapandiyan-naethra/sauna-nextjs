import { client } from "@/lib/graphqlClient";
import { wcClient, wpClient } from "@/lib/wooClient";
import { Product } from "@/types/product";

export async function getProducts(): Promise<Product[]> {
  const { data } = await wcClient.get("/products", {
    params: { per_page: 3, status: "publish" }, // limit products per page
  });
  return data;
}

export async function getProductBySlug(slug: string): Promise<Product> {
  const { data } = await wcClient.get("/products", {
    params: { slug, status: "publish" },
  });
  return data[0]; // WooCommerce returns an array
}

export async function getProductsBySlugs(slugs: string[]) {
  const query = `
    query GetProductsBySlugs($slugs: [String]) {
      products(where: { slugIn: $slugs }, first: 50) {
        nodes {
          id
          slug
          name

          # Pricing – GraphQL requires inline fragments
          ... on SimpleProduct {
            price
            regularPrice
          }
          ... on VariableProduct {
            price
            regularPrice
          }
          ... on ExternalProduct {
            price
            regularPrice
          }
          ... on GroupProduct {
            price
            regularPrice
          }
          ... on ProductWithPricing {
            price
            regularPrice
          }

          # Image
          image {
            sourceUrl
          }

          # Categories
          productCategories {
            nodes {
              name
            }
          }
        }
      }
    }
  `;

  const variables = { slugs };
  const response = await client.request(query, variables);

  return response.products.nodes;
}

export async function getProductsByIds(ids: number[]): Promise<Product[]> {
  if (!ids || ids.length === 0) return [] as Product[];
  // WooCommerce doesn't support multi-id filter directly; fetch in parallel
  const responses = await Promise.all(
    ids.map((id) => wcClient.get(`/products/${id}`))
  );
  return responses.map((r) => r.data);
}
