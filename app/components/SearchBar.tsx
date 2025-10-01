// "use client";

// import { ShoppingCart } from "lucide-react";
// import { useSelector } from "react-redux";
// import { RootState } from "@/app/redux/store";

// // ✅ Make value and onChange optional
// export type SearchBarProps = {
//   value?: string;
//   onChange?: (val: string) => void;
//   showInput?: boolean;
//   showCart?: boolean;
// };

// export default function SearchBar({
//   value = "",
//   onChange,
//   showInput = true,
//   showCart = true,
// }: SearchBarProps) {
//   // Get total items in cart
//   const cartCount = useSelector((state: RootState) =>
//     state.cart.items.reduce((sum: number, item) => sum + item.quantity, 0)
//   );

//   return (
//     <div className="flex justify-between items-center mb-6">
//       <h1 className="text-2xl font-bold">Ecommerce Store</h1>

//       <div className="flex gap-3 items-center">
//         {/* Search input */}
//         {showInput && (
//           <input
//             type="text"
//             placeholder="Search..."
//             className="border p-2 rounded-md focus:outline-none"
//             value={value}
//             onChange={(e) => onChange?.(e.target.value)} 
//           />
//         )}

//         {/* Cart with badge */}
//         {showCart && (
//           <div className="relative cursor-pointer">
//             <ShoppingCart size={30} />
//             {cartCount > 0 && (
//               <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-1.5 py-0.5 rounded-full">
//                 {cartCount}
//               </span>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
