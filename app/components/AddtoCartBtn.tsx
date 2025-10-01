"use client"
import React from 'react'
import {  useAppDispach, useAppSelector } from '../redux/store'
import { decrement, increment, productQtySelector } from '../redux/cartSlice'
import { Product } from '@/interfaces'
import QtyBtn from './QtyBtn'
import Btn from './ui/Btn'



interface Props {
    product:Product
}

const AddtoCartBtn = ({product}:Props) => {
    const qty = useAppSelector((state) => 
        productQtySelector(state,product.id)
    )
    const dispatch = useAppDispach();
    if(!qty){
        return (
            <div className=''>
                {/* <button
                onClick={() => dispatch(increment(product))}
                >Add to Cart</button> */}
                <Btn 
                label='Add to Cart'
                onClick={() => dispatch(increment(product))}
                />
            </div>
        )
    }
  return (
    <QtyBtn 
    OnDecrease={()=>dispatch(decrement(product))}
    OnIncrease={() => dispatch(increment(product))}
    qty={qty}
    />
  )
}

export default AddtoCartBtn