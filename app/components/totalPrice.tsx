import { CartItems, Product } from "@/interfaces";
import { useAppSelector } from "../redux/store"

const CartSummary = () => {
  const cartItems = useAppSelector(state => state.cart.cartItems);

  const subtotal = cartItems.reduce(
    (acc:number, item:CartItems) => acc + item.product.price * item.qty, 
    0
  );

  const shipping = 20; // example fixed shipping
  const tax = subtotal * 0.1; // example 10% tax
  const total = subtotal + shipping + tax;

  return (
    <div className="p-4 border mt-4 rounded-2xl w-48 border-gray-400 shadow">
      <p className="mb-4">Order Summary</p>
      <p>Subtotal: ${subtotal.toFixed(2)}</p>
      <p>Shipping: ${shipping.toFixed(2)}</p>
      <p>Tax: ${tax.toFixed(2)}</p>
      <p className="font-bold text-lg border-t">Total: ${total.toFixed(2)}</p>
      <button className="bg-gray-700 text-white p-1 rounded-xl w-40 mt-3">Proceed Checkout</button>
      <button className="border p-1 rounded-xl w-40 mt-3">Countinue Shoping</button>
    </div>
  );
};

export default CartSummary;
