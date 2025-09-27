'use client'

import { createSlice } from '@reduxjs/toolkit'
import { RootState } from '../store'

interface CartState {
    cart: {
        name: string, price: number, primary_image: string, id: number
        description: string, is_sale: boolean, sale_price: number, slug: string, qty: number, quantity: number
    }[]
}

const initialState: CartState = {
    cart: []
}

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart(state, action) {
            const { product, qty } = action.payload
            state.cart = [...state.cart, { ...product, qty }]
        },

        removeFromCart(state, action) {
            state.cart = state.cart.filter(item => item.id !== action.payload)
        },

        incriment(state, action) {
            state.cart = state.cart.map(item => item.id === action.payload ? { ...item, qty: item.qty + 1 } : item)
        },

        decriment(state, action) {
            state.cart = state.cart.map(item => item.id === action.payload ? { ...item, qty: item.qty - 1 } : item)
        },

        clearCart(state) {
            state.cart = []
        }
    }
})

export const { addToCart, removeFromCart, incriment, decriment, clearCart } = cartSlice.actions

export const cartReducer = cartSlice.reducer;


export const totalAmountCart = ({ shoppingCart }: RootState) => {
    return shoppingCart.cart.reduce((total, product) => {
        return product.is_sale ? total + (product.sale_price * product.qty) : total + (product.price * product.qty)
    }, 0)
}