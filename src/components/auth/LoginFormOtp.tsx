'use client'

import { checkOtp } from "@/actions/auth";
import authContext from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useActionState, useContext, useEffect } from "react";
import { Bounce, toast } from "react-toastify";
import ResendButtonOtp from "./ResendButtonOtp";

export default function LoginFormOtp() {
    const [stateOtp, formActionOtp, pending] = useActionState(checkOtp, { status: '', message: '' })
    const { loginContext } = useContext(authContext)
    const router = useRouter()

    useEffect(() => {
        if (stateOtp.status === 'success' && stateOtp.user) {
            toast.success(stateOtp.message, {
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

            loginContext(stateOtp.user)
            router.push('/')

        } else if (stateOtp.status === 'error') {
            toast.error(stateOtp.message, {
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
    }, [stateOtp])

    return (
        <>
            <form action={formActionOtp}>
                <div className="mb-3">
                    <label className="form-label fw-semibold">کد ورود</label>
                    <input type="text" name="otp" className="form-control rounded-3 py-2" />
                </div>
                <button type="submit" disabled={pending} className="btn btn-primary w-100 py-2 rounded-3 fw-bold">
                    {pending && <span className="spinner-border spinner-border-sm"></span>}
                    تایید
                </button>
            </form>
            <ResendButtonOtp />
        </>
    );
}