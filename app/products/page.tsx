"use client";

import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import FilterBar from "../components/CategoryFilter";
import CartBtn from "../components/CartBtn";
import Link from "next/link";

type Product = {
  id: number;
  image: string;
  title: string;
  price: number;
  category: string;
  description: string;
  rating: {
    rate: number;
    count: number;
  };
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSort, setSelectedSort] = useState("lth");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchAllProducts() {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data: Product[] = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    }

    fetchAllProducts();
  }, []);

  // Filter + Search
  const filtered = products.filter((product) => {
    const matchSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    return matchCategory && matchSearch;
  });

  // Sorting
  const sortedProducts = [...filtered].sort((a, b) => {
    switch (selectedSort) {
      case "lth":
        return a.price - b.price;
      case "htl":
        return b.price - a.price;
      case "hr":
        return b.rating.rate - a.rating.rate;
      case "atz":
        return a.title.localeCompare(b.title);
      case "zta":
        return b.title.localeCompare(a.title);
      default:
        return 0;
    }
  });

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between mb-4 gap-3">
        <h2 className="text-xl font-bold">E-Commerce</h2>
        <div className="flex gap-3 items-center">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded p-2 w-64 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Link href="/cart">
            <CartBtn />
          </Link>
        </div>
      </div>

      {/* Filter Bar */}
      <FilterBar
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedSort={selectedSort}
        onSortChange={setSelectedSort}
      />

      {/* Product Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {sortedProducts.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </div>
  );
}
