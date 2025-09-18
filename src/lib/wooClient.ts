// src/lib/apiClient.ts
import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_WP_API_URL;

// For WooCommerce REST API (wc/v3)
export const wcClient = axios.create({
  baseURL: `${baseURL}/wp-json/wc/v3`,
  auth: {
    username: process.env.WC_KEY || "",
    password: process.env.WC_SECRET || "",
  },
});

// For WordPress Core REST API (wp/v2)
export const wpClient = axios.create({
  baseURL: `${baseURL}/wp-json/wp/v2`,
});

export const apiClient = axios.create({
  baseURL: `${baseURL}/wp-json`,
});
