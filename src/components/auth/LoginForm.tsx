'use client'
import { login } from "@/actions/auth"
import { useActionState, useEffect } from "react"
import { Bounce, toast } from "react-toastify"

interface SetPageProps {
    setPage: (page: number) => void
}

export default function LoginForm({ setPage }: SetPageProps) {

    const [stateLogin, formActionLogin, pending] = useActionState(login, { status: '', message: '' })

    useEffect(() => {
        if (stateLogin.status === 'success') {
            toast.success(stateLogin.message, {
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
            setPage(2)

        } else if (stateLogin.status === 'error') {
            toast.error(stateLogin.message, {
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
    }, [stateLogin, setPage])

    return (
        <form action={formActionLogin}>
            <div className="mb-3">
                <label className="form-label fw-semibold">شماره موبایل</label>
                <input type="text" name="cellphone" className="form-control rounded-3 py-2" placeholder="مثلاً 09121234567" />
            </div>
            <button type="submit" disabled={pending} className="btn btn-primary w-100 py-2 rounded-3 fw-bold">
                {pending && <span className="spinner-border spinner-border-sm"></span>}
                ورود
            </button>
        </form>
    );
}