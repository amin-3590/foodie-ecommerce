'use client'
import { resendOtp } from "@/actions/auth";
import { useActionState, useEffect, useState } from "react";
import { Bounce, toast } from "react-toastify";

export default function ResendButtonOtp() {
    const [stateResendOtp, formActionResendOtp, pending] = useActionState(resendOtp, { status: '', message: '' })

    useEffect(() => {

        if (stateResendOtp.status === 'success') {
            toast.success(stateResendOtp.message, {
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
            setMinutes(1);
            setSeconds(0);

        } else if (stateResendOtp.status === 'error') {
            toast.error(stateResendOtp.message, {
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

    }, [stateResendOtp])


    const [minutes, setMinutes] = useState(1);
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            if (seconds > 0) {
                setSeconds(seconds - 1);
            }

            if (seconds === 0) {
                if (minutes === 0) {
                    clearInterval(interval);
                } else {
                    setSeconds(59);
                    setMinutes(minutes - 1);
                }
            }
        }, 1000);

        return () => {
            clearInterval(interval);
        };
    }, [seconds, minutes]);

    return (
        <div className="text-center mt-3">
            {seconds > 0 || minutes > 0 ? (
                <div className="text-danger fw-semibold">
                    {minutes < 10 ? `0${minutes}` : minutes}:
                    {seconds < 10 ? `0${seconds}` : seconds}
                </div>
            ) : (
                <form action={formActionResendOtp}>
                    <button disabled={pending} type="submit" className="btn btn-outline-dark w-100">
                        {pending && <div className="spinner-border spinner-border-sm me-1"></div>}
                        ارسال مجدد کد
                    </button>
                </form>
            )}
        </div>
    );
}