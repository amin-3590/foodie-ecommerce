'use client'

import Addresses from "@/components/cart/Addresses";
import Coupon from "@/components/cart/Coupon";
import Payment from "@/components/cart/Payment";
import { clearCart, decriment, incriment, removeFromCart, totalAmountCart } from "@/redux/slice/CartSlice";
import { RootState } from "@/redux/store";
import { getBlurDataUrl, numberFormat, salePrecent } from "@/utils/Helper";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function CartPage() {

    const cart = useSelector((state: RootState) => state.shoppingCart.cart)
    const dispatch = useDispatch()
    const totalAmount = useSelector(totalAmountCart)
    const [addressId, setAddressId] = useState('')
    const [coupon, setCoupon] = useState({ code: '', percent: 0 })

    return (
        <>
            {cart.length >= 1 ? (
                <section className="single_page_section layout_padding">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-10 offset-md-1">
                                <div className="row gy-5">
                                    <div className="col-12">
                                        <div className="table-responsive">
                                            <table className="table align-middle">
                                                <thead>
                                                    <tr>
                                                        <th>محصول</th>
                                                        <th>نام</th>
                                                        <th>قیمت</th>
                                                        <th>تعداد</th>
                                                        <th>قیمت کل</th>
                                                        <th></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {cart.map(product => (
                                                        <tr key={product.id}>
                                                            <th>
                                                                <Image src={product.primary_image} className="rounded-3" width={90} height={70} placeholder="blur" blurDataURL={getBlurDataUrl()} alt="product-image" />
                                                            </th>
                                                            <td className="fw-bold">{product.name}</td>
                                                            <td>
                                                                {product.is_sale ? (
                                                                    <>
                                                                        <span>{numberFormat(product.sale_price)}</span>
                                                                        <del className="me-2 text-danger">{numberFormat(product.price)}</del>
                                                                    </>
                                                                ) : (
                                                                    <span>{numberFormat(product.price)}</span>
                                                                )}
                                                                <span className="ms-1">تومان</span>

                                                                {product.is_sale && (
                                                                    <div className="text-danger fs-6">
                                                                        {salePrecent(product.price, product.sale_price)} تخفیف
                                                                    </div>)}
                                                            </td>
                                                            <td>
                                                                <div className="input-counter">
                                                                    <span className="plus-btn" onClick={() => product.quantity > product.qty && dispatch(incriment(product.id))}>
                                                                        +
                                                                    </span>
                                                                    <div className="input-number">{product.qty}</div>
                                                                    <span className="minus-btn" onClick={() => product.qty > 1 && dispatch(decriment(product.id))}>
                                                                        -
                                                                    </span>
                                                                </div>
                                                            </td>
                                                            <td>
                                                                {product.is_sale ? (
                                                                    <span>{numberFormat(product.sale_price * product.qty)}</span>
                                                                ) : (
                                                                    <span>{numberFormat(product.price * product.qty)}</span>
                                                                )}
                                                                <span className="ms-1">تومان</span>
                                                            </td>
                                                            <td>
                                                                <i onClick={() => dispatch(removeFromCart(product.id))} className="bi bi-x text-danger fw-bold fs-4 cursor-pointer"></i>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                        <button onClick={() => dispatch(clearCart())} className="btn btn-primary mb-4">پاک کردن سبد خرید</button>
                                    </div>
                                </div>

                                <div className="row mt-4">

                                    <Coupon setCoupon={setCoupon} />

                                    <Addresses setAddressId={setAddressId} />

                                </div>

                                <div className="row justify-content-center mt-5">
                                    <div className="col-12 col-md-6">
                                        <div className="card">
                                            <div className="card-body p-4">
                                                <h5 className="card-title fw-bold">مجموع سبد خرید</h5>
                                                <ul className="list-group mt-4">
                                                    <li className="list-group-item d-flex justify-content-between">
                                                        <div>مجموع قیمت :</div>
                                                        <div>
                                                            {numberFormat(totalAmount)} تومان
                                                        </div>
                                                    </li>
                                                    <li className="list-group-item d-flex justify-content-between">
                                                        <div>تخفیف :
                                                            <span className="text-danger ms-1">{coupon.percent}%</span>
                                                        </div>
                                                        <div className="text-danger">
                                                            {numberFormat((totalAmount * coupon.percent) / 100)} تومان
                                                        </div>
                                                    </li>
                                                    <li className="list-group-item d-flex justify-content-between">
                                                        <div>قیمت پرداختی :</div>
                                                        <div>
                                                            {numberFormat(totalAmount - (totalAmount * coupon.percent) / 100)} تومان
                                                        </div>
                                                    </li>
                                                </ul>
                                                <Payment cart={cart} addressId={addressId} coupon={coupon.code} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section >
            ) : (
                <div className="cart-empty">
                    <div className="text-center">
                        <div>
                            <i className="bi bi-basket-fill" style={{ fontSize: '80px' }}></i>
                        </div>
                        <h4 className="text-bold">سبد خرید شما خالی است</h4>
                        <Link href='/menu' className="btn btn-outline-dark mt-3">
                            مشاهده محصولات
                        </Link>
                    </div>
                </div>
            )}

        </>

    );
}