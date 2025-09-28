'use client'

import { paymaentVerify } from "@/actions/cart";
import { clearCart } from "@/redux/slice/CartSlice";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

interface PaymentType {
    status?: boolean;
    error?: string
}


export default function VerifyPage() {

    const searchParams = useSearchParams()
    const status = searchParams.get('status') as string
    const trackId = searchParams.get('trackId') as string
    const dispatch = useDispatch()

    const [payment, setPayment] = useState<PaymentType>({})
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setLoading(true)
        const verify = async () => {
            const data = await paymaentVerify(status, trackId)
            if (data.payment.status) {
                dispatch(clearCart())
            }

            setPayment(data.payment)
            setLoading(false)
        }

        verify()

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [status, trackId])

    return (
        <section className="auth_section ">
            <div className="container">
                <div className="row mt-5">
                    <div className="col-md-6 offset-md-3 text-center">
                        {loading ? (<div className="spinner-border spinner-border"></div>) : (
                            <div className="card">
                                <div className="card-body">
                                    <div className="text-center mb-5">
                                        <i className={payment.status ? "bi bi-check-circle-fill text-success fs-1" : 'bi bi-x-circle-fill text-danger fs-1'}></i>

                                        {payment.status ? (
                                            <h5 className="mt-3 text-success">پرداخت شما با موفقیت انجام شد</h5>
                                        ) : (
                                            <h5 className="mt-3 text-danger">{payment.error}</h5>
                                        )}
                                    </div>

                                    <div className="d-flex justify-content-between">
                                        {payment.status ? (
                                            <Link href="/profile" className="btn btn-primary">مشاهده سفارش</Link>
                                        ) : (
                                            <Link href="/cart" className="btn btn-primary">سبد خرید</Link>
                                        )}
                                        <Link href="/" className="btn btn-dark">بازگشت به سایت</Link>
                                    </div>

                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </section>
    );
}