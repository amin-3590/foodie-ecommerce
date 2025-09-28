'use client'

import { payment } from "@/actions/cart";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react"
import { Bounce, toast } from "react-toastify"

interface TypeProps {
    addressId: string;
    cart: { id: number, qty: number }[];
    coupon: string;
}

export default function Payment({ cart, addressId, coupon }: TypeProps) {

    const [paymentState, paymentFormAction, pending] = useActionState(payment, { status: '', message: '' })
    const router = useRouter()

    useEffect(() => {
        if (paymentState.status === 'success') {
            toast.success(paymentState.message, {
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

            router.push(paymentState.url)

        } else if (paymentState.status === 'error') {
            toast.error(paymentState.message, {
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
    }, [paymentState])

    return (
        <form action={paymentFormAction}>
            <input type="hidden" name="address_id" value={addressId} />
            <input type="hidden" name="cart" value={JSON.stringify(cart)} />
            <input type="hidden" name="coupon" value={coupon} />
            <button type="submit" disabled={pending} className="user_option btn-auth mt-4">
                {pending && <div className="spinner-border spinner-border-sm"></div>}
                پرداخت
            </button>
        </form>
    );
}