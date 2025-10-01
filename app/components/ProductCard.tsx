import Image from "next/image"
import Link from "next/link"
import Rate from "./Rating"
import AddtoCartBtn from "./AddtoCartBtn"

type ProductProps = {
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
export default function ProductCard({
  id,
  image,
  title,
  price,
  category,
  description,
  rating
}: ProductProps) {
  return (
    <Link
      href={`/products/${id}`}
      className="border border-gray-300 p-4 rounded shadow-lg hover:shadow-xl transition"
    >
      <Image
        src={image}
        alt={title}
        width={150}
        height={150}
        className="h-40 w-auto object-contain mx-auto mb-4"
      />
      <h2 className="text-xl font-semibold line-clamp-1">{title}</h2>
      <h5 className="font-semibold">{category}</h5>
      <p className="text-sm text-gray-600 line-clamp-2">{description}</p>
      <Rate rate={rating} />
      <div className="flex justify-between">
      <p className="text-blue-400 font-bold">${price}</p>
      <AddtoCartBtn
        product={{ id, image, title, price, category, description, rating }}
      />
      </div>
    </Link>
  )
}
