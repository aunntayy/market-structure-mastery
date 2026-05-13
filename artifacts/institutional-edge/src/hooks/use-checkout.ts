import { useQuery, useMutation } from "@tanstack/react-query";
import { useUser } from "@clerk/react";
import { useLocation } from "wouter";

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

interface Price {
  id: string;
  unit_amount: number | null;
  currency: string;
  type: string;
  recurring: { interval: string } | null;
  metadata: Record<string, string>;
}

interface Product {
  id: string;
  name: string;
  description: string | null;
  active: boolean;
  metadata: Record<string, string>;
  prices: Price[];
}

async function fetchProductsWithPrices(): Promise<Product[]> {
  const res = await fetch("/api/products-with-prices");
  if (!res.ok) throw new Error("Failed to fetch products");
  const data = await res.json();
  return data.data;
}

async function createCheckoutSession(priceId: string, email?: string): Promise<string> {
  const res = await fetch("/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ priceId, email }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to create checkout session");
  }
  const { url } = await res.json();
  return url;
}

export function useProducts() {
  return useQuery({
    queryKey: ["stripe-products"],
    queryFn: fetchProductsWithPrices,
    staleTime: 5 * 60 * 1000,
  });
}

export function useProductPrices(productName: string) {
  const { data: products, ...rest } = useProducts();
  const product = products?.find((p) => p.name === productName);
  const monthly = product?.prices.find(
    (p) => p.type === "recurring" || p.recurring
  ) ?? null;
  const lifetime = product?.prices.find(
    (p) => p.type === "one_time" || (!p.recurring && p.type !== "recurring")
  ) ?? null;
  return { product, monthly, lifetime, ...rest };
}

export function useCheckout() {
  const { isSignedIn, isLoaded, user } = useUser();
  const [, setLocation] = useLocation();

  const mutation = useMutation({
    mutationFn: async (priceId: string) => {
      if (!isLoaded) return;

      if (!isSignedIn) {
        const currentPath = window.location.pathname;
        setLocation(`${basePath}/sign-in?redirect_url=${encodeURIComponent(currentPath)}`);
        return;
      }

      const email = user?.primaryEmailAddress?.emailAddress;
      const url = await createCheckoutSession(priceId, email);
      window.location.href = url;
    },
  });

  return {
    checkout: mutation.mutate,
    isLoading: mutation.isPending,
    error: mutation.error,
  };
}
