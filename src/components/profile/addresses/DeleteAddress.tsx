'use client'

import { deleteFormAddress } from "@/actions/profile";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";

export default function DeleteAddress({ address_id }: { address_id: number }) {
    const [stateDeleteAddress, formActionDeleteAddress, pending] = useActionState(deleteFormAddress, { status: '', message: '' })

    useEffect(() => {
        if (stateDeleteAddress.status === 'error') {
            toast.error(stateDeleteAddress.message)

        } else if (stateDeleteAddress.status === 'success') {
            toast.success(stateDeleteAddress.message)
        }

    }, [stateDeleteAddress])

    return (
        <form action={formActionDeleteAddress} className="form-delete-address">
            <input type="hidden" name='address_id' defaultValue={address_id} />
            <button disabled={pending} className="btn btn-dark">
                {pending && <span className="spinner-border spinner-border-sm"></span>}
                حذف
            </button>
        </form>
    );
}