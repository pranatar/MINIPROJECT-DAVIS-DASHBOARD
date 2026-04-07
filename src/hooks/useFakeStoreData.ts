import { useQuery } from "@tanstack/react-query";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

const fetchProducts = async (): Promise<Product[]> => {
  const res = await fetch("https://fakestoreapi.com/products");
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
};

export const useFakeStoreData = () => {
  return useQuery({
    queryKey: ["fakestore-products"],
    queryFn: fetchProducts,
    staleTime: 1000 * 60 * 10,
  });
};

export const getCategoryDistribution = (products: Product[]) => {
  const map: Record<string, number> = {};
  products.forEach((p) => {
    map[p.category] = (map[p.category] || 0) + 1;
  });
  return Object.entries(map).map(([name, value]) => ({ name, value }));
};

export const getPriceTrend = (products: Product[]) => {
  const sorted = [...products].sort((a, b) => a.id - b.id);
  return sorted.map((p) => ({
    id: p.id,
    name: p.title.slice(0, 15) + "...",
    price: p.price,
    rating: p.rating.rate,
  }));
};

export const getCategoryComparison = (products: Product[]) => {
  const map: Record<string, { total: number; count: number; avgRating: number; ratingSum: number }> = {};
  products.forEach((p) => {
    if (!map[p.category]) map[p.category] = { total: 0, count: 0, avgRating: 0, ratingSum: 0 };
    map[p.category].total += p.price;
    map[p.category].count += 1;
    map[p.category].ratingSum += p.rating.rate;
  });
  return Object.entries(map).map(([category, d]) => ({
    category: category.charAt(0).toUpperCase() + category.slice(1),
    avgPrice: Math.round((d.total / d.count) * 100) / 100,
    avgRating: Math.round((d.ratingSum / d.count) * 100) / 100,
    totalProducts: d.count,
  }));
};
