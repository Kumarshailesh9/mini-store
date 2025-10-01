"use client"
import { ShoppingCart } from 'lucide-react';
import { useAppSelector } from '../redux/store';
import { totalCartitemSelector, totalPriceSelector } from '../redux/cartSlice';

const CartBtn = () => {
    const totalItems = useAppSelector(totalCartitemSelector)
  return (
    <div className='relative'>
        <ShoppingCart className='w-9 ' size={35}/>
        {!!totalItems && <div className="bg-red-600 flex justify-center items-center rounded-full w-6 absolute -top-2 -right-2 text-white">{totalItems}</div>}
    </div>
  )
}

export default CartBtn