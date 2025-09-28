'use client'

import { checkCoupon } from "@/actions/cart";
import { useActionState, useEffect } from "react";
import { Bounce, toast } from "react-toastify";

interface SetCouponType {
    setCoupon: (coupon: { code: string, percent: number }) => void
}

export default function Coupon({ setCoupon }: SetCouponType) {

    const [couponState, CouponFormAction, pending] = useActionState(checkCoupon, { status: '', message: '' })

    useEffect(() => {
        if (couponState.status === 'success' && couponState.percentage && couponState.code) {
            toast.success(couponState.message, {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "colored",
                transition: Bounce,
            })

            setCoupon({ code: couponState.code, percent: couponState.percentage })

        } else if (couponState.status === 'error') {
            toast.error(couponState.message, {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "colored",
                transition: Bounce,
            })

        }

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [couponState])

    return (
        <div className="col-12 col-md-6">
            <form action={CouponFormAction} className="input-group mb-3">
                <input type="text" name="code" className="form-control" placeholder="کد تخفیف" />
                <button disabled={pending} className="input-group-text" id="basic-addon2">
                    اعمال کد تخفیف
                </button>
            </form>
        </div>
    );
}