"use client"

import { useEffect, useState } from "react"
import ProductCard from "../components/ProductCard";
import FilterBar from "../components/CategoryFilter";
import CartBtn from "../components/CartBtn";
import Link from "next/link";


type Product = {
  id: number
  image: string
  title: string
  price: number
  category: string
  description: string
  rating: {
    rate: number
    count: number
  }
}

export default function Product() {
  const [products, setProducts] = useState<Product[]>([]);
  const [product] =useState(products);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSort, setSelectedSort] = useState("lth");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function allProducts() {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      console.log(data);
      setProducts(data);
    }
    allProducts();
  }, []);

  // filter + search
  let filtered = products.filter((product) => {
    const matchSearch = product.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = selectedCategory === "all" || product.category === selectedCategory;
    return matchCategory && matchSearch;
  });

  // sorting
  if (selectedSort === "lth") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (selectedSort === "htl") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (selectedSort === "hr") {
    filtered.sort((a, b) => b.rating.rate - a.rating.rate);
  } else if (selectedSort === "atz") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  } else if (selectedSort === "zta") {
    filtered.sort((a, b) => b.title.localeCompare(a.title));
  }

  return (
    <div className="p-6">
      <div className="flex mb-3 justify-between ">
        <div>
          <h2 className="text-xl font-bold">Ecommerce</h2>
        </div>
        <div className="flex gap-4">
          <input 
          placeholder="Search....."
          value={search}
          onChange={(e) =>setSearch(e.target.value)}
          className="border p-2 rounded w-64"
          />
          <Link href={"/cart"}><CartBtn /></Link>
          
        </div>
      </div>

      <FilterBar
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedSort={selectedSort}
        onSortChange={setSelectedSort}
      />

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
}
