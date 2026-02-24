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

// Attach client-side loading interceptors
function attachLoadingInterceptors(instance: typeof wcClient) {
  // Only run in browser; SSR shouldn't manipulate client store
  if (typeof window === "undefined") return;

  // Lazy import to avoid SSR issues
  // eslint-disable-next-line @typescript-eslint/consistent-type-imports
  let start: (() => void) | null = null;
  // eslint-disable-next-line @typescript-eslint/consistent-type-imports
  let stop: (() => void) | null = null;

  const ensureStore = async () => {
    if (!start || !stop) {
      const mod = await import("@/store/loadingStore");
      start = mod.useGlobalLoading.getState().start;
      stop = mod.useGlobalLoading.getState().stop;
    }
  };

  instance.interceptors.request.use(async (config) => {
    try {
      await ensureStore();
      start && start();
    } catch {}
    return config;
  });

  instance.interceptors.response.use(
    async (response) => {
      try {
        await ensureStore();
        stop && stop();
      } catch {}
      return response;
    },
    async (error) => {
      try {
        await ensureStore();
        stop && stop();
      } catch {}
      return Promise.reject(error);
    }
  );
}

attachLoadingInterceptors(wpClient);
attachLoadingInterceptors(wcClient);
attachLoadingInterceptors(apiClient);