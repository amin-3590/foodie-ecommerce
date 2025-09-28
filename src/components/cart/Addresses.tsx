'use client'
import { getAddress } from "@/actions/cart";
import Link from "next/link";
import { useEffect, useState } from "react";

interface AddressType {
    id: number;
    title: string;
}

interface AddressIdType {
    setAddressId: (addressId: string) => void
}

export default function Addresses({ setAddressId }: AddressIdType) {
    const [address, setAddress] = useState<AddressType[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setLoading(true)
        const fetchAddress = async () => {
            const data = await getAddress()
            setAddress(data)
            setLoading(false)
        }

        fetchAddress()
    }, [])

    return (
        <div className="col-12 col-md-6 d-flex justify-content-end align-items-baseline">
            {loading ? (<div className="spinner-border spinner-border-sm" role="status"></div>) : (
                <>
                    <select style={{ width: "200px" }} onChange={(e) => setAddressId(e.target.value)} defaultValue='' className="form-select ms-3" aria-label="Default select example">
                        <option value="" disabled>انتخاب آدرس</option>
                        {address.map(item => (
                            <option key={item.id} value={item.id}>{item.title}</option>
                        ))}
                    </select>
                    <Link href="/profile/addresses" className="btn btn-primary ms-2">
                        ایجاد آدرس
                    </Link>
                </>
            )}

        </div>
    );
}