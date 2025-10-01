import { CartItems } from '@/interfaces'
import Image from 'next/image'
import React from 'react'
import QtyBtn from './QtyBtn'
import { decrement, increment, removeItem } from '../redux/cartSlice'
import { useAppDispach } from '../redux/store'

interface Props {
    cartItem: CartItems
}

const CartItemCard = ({ cartItem }: Props) => {
     const dispatch = useAppDispach();
    return (
        <>
        <div className="flex items-center p-3 border rounded-xl border-gray-300">
            <div className="flex-shrink-0 w-20">
                <Image
                    src={cartItem.product.image}
                    alt={cartItem.product.title}
                    width={50}
                    height={65}
                    className="object-contain"
                />
            </div>
            <div className="flex-1 px-4">
                <p className="font-semibold line-clamp-1">{cartItem.product.title}</p>
                <p className="text-gray-600 line-clamp-1">{cartItem.product.description}</p>
                <div className="flex justify-between mt-1 text-sm text-gray-500">
                    <p>{cartItem.product.category}</p>
                    <p>⭐{cartItem.product.rating.rate} ({cartItem.product.rating.count})</p>
                </div>
            </div>
            <div className="flex-shrink-0 w-20 text-center">
                <p>${(cartItem.product.price*cartItem.qty).toFixed(2)}</p>
                <QtyBtn 
                OnDecrease={()=>dispatch(decrement(cartItem.product))}
                    OnIncrease={() => dispatch(increment(cartItem.product))}
                    qty={cartItem.qty}
                />
                <button className='text-red-500 mt-2' onClick={()=> dispatch(removeItem(cartItem.product))}>Remove</button>
            </div>
        </div>
        </>
        
    )
}

export default CartItemCard
