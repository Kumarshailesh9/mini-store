"use client"

import { CartItems } from "@/interfaces";
import CartItemCard from "../components/CartItemCard";
import CartSummary from "../components/totalPrice";
import { useAppSelector } from "../redux/store"

const page = () => {
    const cartItems = useAppSelector(
        ((state) => state.cart.cartItems)
    );
  return (
    <div className="p-5">
      <div className="mb-5">
        <h1 className="font-bold text-2xl text-gray-700">Shopping Cart</h1>
        <p className="text-sm">Review and manage your cart items</p>
      </div>

      {cartItems.length === 0? (
        <div className="text-center py-10 text-gray-500 border rounded">
          <p className="text-lg font-semibold">🛒 Your cart is empty</p>
          <p className="text-sm">Add items to see them here</p>
        </div>
      ): (
        
        
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 border p-2 rounded-2xl border-gray-300">
            <p className="mb-2 font-semibold">Cart Items</p>
            {cartItems.map((item: CartItems) => (
              <CartItemCard key={item.product.id} cartItem={item} />
            ))}
          </div>
          <div className="md:w-1/3 p-4">
            <CartSummary />
          </div>
        </div>
      )}
    </div>
  )
}

export default page