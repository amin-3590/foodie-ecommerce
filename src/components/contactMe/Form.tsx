'use client'

import { createMessage } from "@/actions/contact";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { Bounce, toast } from "react-toastify";

export default function Form() {
    const [state, formAction, pending] = useActionState(createMessage, { status: '', message: '' })
    const formRef = useRef<HTMLFormElement>(null)

    useEffect(() => {
        if (state.status === 'success') {
            toast.success(state.message, {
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
            formRef.current?.reset()

        } else if (state.status === 'error') {
            toast.error(state.message, {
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
    }, [state])

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        startTransition(() => {
            formAction(data)
        })
    }

    return (
        <form onSubmit={(e) => handleSubmit(e)} ref={formRef}>
            <div>
                <input type="text" name="name" className="form-control" placeholder="نام و نام خانوادگی" />
            </div>
            <div>
                <input type="email" name="email" className="form-control form-rtl" placeholder="ایمیل" />
            </div>
            <div>
                <input type="text" name="subject" className="form-control" placeholder="موضوع پیام" />
            </div>
            <div>
                <textarea rows={10} name="text" style={{ height: '100px' }} className="form-control"
                    placeholder="متن پیام"></textarea>
            </div>
            <div className="btn_box">
                <button type="submit" disabled={pending}>
                    {pending && <span className="spinner-border spinner-border-sm"></span>}
                    ارسال پیام
                </button>
            </div>
        </form>
    );
}