'use client'
import { editForm } from "@/actions/profile";
import { useActionState, useEffect } from "react";
import { Bounce, toast } from "react-toastify";

interface UserDataType {
    id: number,
    name: string,
    email: string,
    cellphone: string,
}

export default function EditForm({ data }: { data: UserDataType }) {
    const [state, formAction, pending] = useActionState(editForm, { status: '', message: '' })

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

    return (
        <form action={formAction} className="vh-70">
            <div className="row g-4">
                <div className="col col-md-6">
                    <label className="form-label">نام و نام خانوادگی</label>
                    <input type="text" name="name" className="form-control" defaultValue={data.name} />
                </div>
                <div className="col col-md-6">
                    <label className="form-label">ایمیل</label>
                    <input type="text" name="email" className="form-control" defaultValue={data.email} />
                </div>
                <div className="col col-md-6">
                    <label className="form-label">شماره تلفن</label>
                    <input type="text" disabled className="form-control" defaultValue={data.cellphone} />
                </div>
            </div>
            <button type="submit" disabled={pending} className="btn btn-primary mt-4">
                {pending && <span className="spinner-border spinner-border-sm"></span>}
                ویرایش
            </button>
        </form>
    );
}