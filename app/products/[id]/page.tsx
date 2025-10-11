import AddtoCartBtn from "@/app/components/AddtoCartBtn";
import Image from "next/image";
import Link from "next/link";
import CartBtn from "@/app/components/CartBtn";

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

// ✅ FIXED: params is a Promise in Next.js 15+
export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch product data");
  }

  const product: Product = await res.json();

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between p-5">
        <Link href="/" className="text-xl font-semibold">
          Ecommerce
        </Link>
        <Link href="/cart">
          <CartBtn />
        </Link>
      </div>

      <div className="mx-auto p-5 h-max">
        <div className="flex flex-col md:flex-row gap-10 bg-white rounded-2xl max-h-max shadow-md p-6">
          {/* Image Section */}
          <div className="flex-1 flex items-center justify-center border border-gray-300 p-6 rounded-xl">
            <Image
              src={product.image}
              alt={product.title}
              width={250}
              height={500}
              className="object-contain rounded-lg"
            />
          </div>

          {/* Product Info */}
          <div className="flex-1 space-y-4">
            <p className="text-sm text-gray-500 uppercase">{product.category}</p>
            <h1 className="text-3xl font-bold text-gray-800">{product.title}</h1>

            <p className="text-2xl font-semibold text-blue-600">
              ${product.price}
            </p>

            <div className="flex items-center gap-2 text-yellow-500">
              ⭐ {product.rating.rate}
              <span className="text-gray-500 text-sm">
                ({product.rating.count} reviews)
              </span>
            </div>

            <div>
              <h2 className="text-lg font-semibold mb-2">Description</h2>
              <p className="text-gray-700 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-6">
              <AddtoCartBtn product={product} />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
