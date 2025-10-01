"use client"
import { configureStore } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import cartReducer from "./cartSlice";


export const store = configureStore({
    reducer:{
        cart:cartReducer
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispach = typeof store.dispatch;

export const useAppDispach:() => AppDispach = useDispatch;
export const useAppSelector : TypedUseSelectorHook<RootState> = useSelector; 