'use client'
import { addToCart, removeFromCart } from "@/redux/slice/CartSlice";
import { getBlurDataUrl, numberFormat } from "@/utils/Helper";
import Image from "next/image";
import Link from "next/link";
import { useDispatch } from "react-redux";

export interface ProductType {
    id: number, name: string, price: number, primary_image: string,
    description: string, is_sale: boolean, sale_price: number, slug: string, quantity: number
}

export default function Product({ product }: { product: ProductType }) {

    const dispatch = useDispatch()

    const handleAddToCart = () => {
        dispatch(removeFromCart(product.id))
        dispatch(addToCart({ product, qty: 1 }))
    }

    return (
        <div className="box">
            <div>
                <Link href={`/product/${product.slug}`} className="img-box">
                    <Image src={product.primary_image}
                        placeholder="blur"
                        blurDataURL={getBlurDataUrl()}
                        width="100"
                        height="65"
                        sizes="100vw"
                        style={{
                            width: "100%",
                            height: "auto"
                        }}
                        alt="product-image" />
                </Link>

                <div className="detail-box">
                    <Link href={`/product/${product.slug}`}>
                        <h5 className="text-warning">
                            {product.name}
                        </h5>
                    </Link>
                    <p>
                        {product.description}
                    </p>
                    <div className="options">
                        <h6>
                            {product.is_sale ? (
                                <>
                                    <span className="text-warning">{numberFormat(product.sale_price)}</span>
                                    <del className="me-2 text-danger">{numberFormat(product.price)}</del>
                                </>
                            ) : (
                                <span className="text-warning">{numberFormat(product.price)}</span>
                            )}
                            <span className="text-warning">تومان</span>
                        </h6>

                        <button onClick={() => handleAddToCart()}>
                            <i className="bi bi-cart-fill text-white fs-5"></i>
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
}