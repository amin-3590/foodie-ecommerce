'use client'

import { clearCart, decriment, incriment, removeFromCart } from "@/redux/slice/CartSlice";
import { RootState } from "@/redux/store";
import { getBlurDataUrl, numberFormat, salePrecent } from "@/utils/Helper";
import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";

export default function CartPage() {

    const cart = useSelector((state: RootState) => state.shoppingCart.cart)
    const dispatch = useDispatch()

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
                                    <div className="col-12 col-md-6">
                                        <div className="input-group mb-3">
                                            <input type="text" className="form-control" placeholder="کد تخفیف" />
                                            <button className="input-group-text" id="basic-addon2">اعمال کد
                                                تخفیف</button>
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6 d-flex justify-content-end align-items-baseline">
                                        <div>
                                            انتخاب آدرس
                                        </div>
                                        <select style={{ width: "200px;" }} className="form-select ms-3" aria-label="Default select example">
                                            <option selected>منزل</option>
                                            <option value="1">محل کار</option>
                                        </select>
                                        <a href="profile.html" className="btn btn-primary">
                                            ایجاد آدرس
                                        </a>
                                    </div>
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
                                                            535,000 تومان
                                                        </div>
                                                    </li>
                                                    <li className="list-group-item d-flex justify-content-between">
                                                        <div>تخفیف :
                                                            <span className="text-danger ms-1">10%</span>
                                                        </div>
                                                        <div className="text-danger">
                                                            53,500 تومان
                                                        </div>
                                                    </li>
                                                    <li className="list-group-item d-flex justify-content-between">
                                                        <div>قیمت پرداختی :</div>
                                                        <div>
                                                            481,500 تومان
                                                        </div>
                                                    </li>
                                                </ul>
                                                <button className="user_option btn-auth mt-4">پرداخت</button>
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