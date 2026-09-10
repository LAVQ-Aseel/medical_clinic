"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { api } from "@/src/lib/api";
import type { Product, Service, VideoClip } from "@/src/lib/types";

type ClinicContextValue = {
  services: Service[];
  products: Product[];
  videos: VideoClip[];
  loading: boolean;
  fromApi: boolean;
  error: string | null;
  refresh: () => Promise<void>;
};

const ClinicContext = createContext<ClinicContextValue | undefined>(undefined);

// Helper function to deduplicate array by key
function deduplicate<T>(array: T[], getKey: (item: T) => string | number): T[] {
  const seen = new Set<string | number>();
  return array.filter((item) => {
    const key = getKey(item);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function ClinicProvider({ children }: { children: ReactNode }) {
  // Rely 100% strictly on Database data (no catalog fallbacks)
  const [services, setServices] = useState<Service[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [videos, setVideos] = useState<VideoClip[]>([]);
  const [loading, setLoading] = useState(true);
  const [fromApi, setFromApi] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch Services, Products, and Videos strictly from Database API endpoints
      const [svcRes, prodRes, vidRes] = await Promise.all([
        api<{ success: boolean; services: Service[] }>("/services/getAllServices"),
        api<{ success: boolean; product: Product[] }>("/products/getAllProducts"),
        api<{ success: boolean; videos: VideoClip[] }>("/videos/getAllVideos").catch(() => null),
      ]);

      if (svcRes?.services && Array.isArray(svcRes.services)) {
        const formattedServices = svcRes.services.map((s) => ({
          ...s,
          price: Number(s.price),
        }));
        // Deduplicate services by services_id or services_name
        setServices(deduplicate(formattedServices, (s) => s.services_id || s.services_name));
      } else {
        setServices([]);
      }

      if (prodRes?.product && Array.isArray(prodRes.product)) {
        const formattedProducts = prodRes.product.map((p) => ({
          ...p,
          price: Number(p.price),
        }));
        // Deduplicate products by product_id or product_name
        setProducts(deduplicate(formattedProducts, (p) => p.product_id || p.product_name));
      } else {
        setProducts([]);
      }

      if (vidRes?.videos && Array.isArray(vidRes.videos)) {
        setVideos(deduplicate(vidRes.videos, (v) => v.id || v.title));
      } else {
        setVideos([]);
      }

      setFromApi(true);
    } catch (err) {
      console.error("Database fetch error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "تعذر جلب البيانات من قاعدة البيانات — يرجى التأكد من تشغيل الخادم"
      );
      setServices([]);
      setProducts([]);
      setVideos([]);
      setFromApi(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const value = useMemo(
    () => ({ services, products, videos, loading, fromApi, error, refresh }),
    [services, products, videos, loading, fromApi, error, refresh]
  );

  return (
    <ClinicContext.Provider value={value}>{children}</ClinicContext.Provider>
  );
}

export function useClinic() {
  const ctx = useContext(ClinicContext);
  if (!ctx) throw new Error("useClinic must be used within ClinicProvider");
  return ctx;
}
