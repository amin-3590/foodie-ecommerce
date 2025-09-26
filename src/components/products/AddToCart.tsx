'use client'

import { useState } from "react";
import { ProductType } from "./Product";
import { useDispatch } from "react-redux";
import { addToCart, removeFromCart } from "@/redux/slice/CartSlice";

export default function AddToCart({ product }: { product: ProductType }) {

    const [quantity, setQuantity] = useState(1)
    const dispatch = useDispatch()

    const handleAddToCart = () => {
        dispatch(removeFromCart(product.id))
        dispatch(addToCart({ product, qty: quantity }))
    }

    return (
        <div className="mt-5 d-flex">
            <button onClick={() => handleAddToCart()} className="btn-add">افزودن به سبد خرید</button>
            <div className="input-counter ms-4">
                <span className="plus-btn" onClick={() => product.quantity > quantity && setQuantity(quantity + 1)}>
                    +
                </span>
                <div className="input-number">{quantity}</div>
                <span className="minus-btn" onClick={() => quantity > 1 && setQuantity(quantity - 1)}>
                    -
                </span>
            </div>
        </div>
    );
}