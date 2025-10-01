import type { CartItems, Product } from "@/interfaces";
import { createSelector, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "./store";

export interface CartState {
    cartItems: CartItems[]
}

const initialState: CartState = {
    cartItems: []
}

export const CartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        increment: (state, action: PayloadAction<Product>) => {
            const item = state.cartItems.find((el) =>
                el.product.id === action.payload.id
            )
            if (item) item.qty++;
            else {
                state.cartItems.push({
                    product: action.payload,
                    qty: 1
                })
            }
        },
        decrement: (state, action: PayloadAction<Product>) => {
            const item = state.cartItems.find((el) =>
                el.product.id === action.payload.id
            )
            if (item) {
                item.qty--;
                if (item.qty === 0) {
                    state.cartItems = state.cartItems.filter(
                        (el) => el.product.id !== action.payload.id
                    )
                }
            }
        },
        removeItem: (state, action) => {
            state.cartItems = state.cartItems.filter(item => item.product.id !== action.payload.id)
        }

    }
})

const CartItems = (state: RootState) => state.cart.cartItems;
export const totalCartitemSelector = createSelector([CartItems], (CartItems) => CartItems.reduce(
    (total: number, curr: CartItems) => (total += curr.qty), 0)
)

export const totalPriceSelector = createSelector([CartItems], (CartItems) => CartItems.reduce(
    (total: number, curr: CartItems) => (total += curr.qty * curr.product.price), 0
))

export const productQtySelector = createSelector(
    [CartItems, (CartItems, productId: number) => productId],
    (CartItems, productId) =>
        CartItems.find((el) => el.product.id === productId)?.qty
)
export const { increment, decrement , removeItem} = CartSlice.actions;
export default CartSlice.reducer;