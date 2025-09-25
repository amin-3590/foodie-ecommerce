'use client'
import { editFormAddress } from "@/actions/profile";
import { AddressType } from "@/app/profile/addresses/page";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { Bounce, toast } from "react-toastify";
import DeleteAddress from "./DeleteAddress";


export interface ProvincesType {
    id: number;
    name: string;
}

export interface CitiesType {
    id: number;
    name: string;
    province_id: number,
}

export default function EditAddress({ address, provinces, cities }: { address: AddressType, provinces: ProvincesType[], cities: CitiesType[] }) {

    const [stateEditAddress, formActionEditAddress, pending] = useActionState(editFormAddress, { status: '', message: '' })
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (stateEditAddress.status === 'success') {
            toast.success(stateEditAddress.message, {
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

        } else if (stateEditAddress.status === 'error') {
            toast.error(stateEditAddress.message, {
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
    }, [stateEditAddress])

    const [citiesFilter, setCitiesFilter] = useState(cities.filter(city => city.province_id === provinces[0].id))

    const changeProvince = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setCitiesFilter(cities.filter(city => city.province_id === parseInt(e.target.value)))
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        startTransition(() => {
            formActionEditAddress(data)
        })
    }

    return (
        <div className="card card-body position-relative">
            <form onSubmit={(e) => handleSubmit(e)} className="row g-4">
                <div className="col col-md-6">
                    <label className="form-label">عنوان</label>
                    <input name="title" type="text" defaultValue={address.title} className="form-control" />
                </div>
                <div className="col col-md-6">
                    <label className="form-label">شماره تماس</label>
                    <input name="cellphone" type="text" defaultValue={address.cellphone} className="form-control" />
                </div>
                <div className="col col-md-6">
                    <label className="form-label">کد پستی</label>
                    <input name="postal_code" type="text" defaultValue={address.postal_code} className="form-control" />
                </div>
                <div className="col col-md-6">
                    <label className="form-label">استان</label>
                    <select name="province_id" onChange={(e) => changeProvince(e)} className="form-select">
                        {provinces.map(province => (
                            <option key={province.id} value={province.id}>{province.name}</option>
                        ))}
                    </select>
                </div>
                <div className="col col-md-6">
                    <label className="form-label">شهر</label>
                    <select name="city_id" className="form-select">
                        {citiesFilter.map(city => (
                            <option key={city.id} value={city.id}>{city.name}</option>
                        ))}
                    </select>
                </div>
                <div className="col col-md-12">
                    <label className="form-label">آدرس</label>
                    <textarea name="address" rows={5} defaultValue={address.address} className="form-control">
                    </textarea>
                </div>

                <input type="hidden" name="address_id" defaultValue={address.id} />

                <div>
                    <button disabled={pending} className="btn btn-primary">
                        {pending && <span className="spinner-border spinner-border-sm"></span>}
                        ویرایش
                    </button>
                </div>
            </form>

            <DeleteAddress address_id={address.id} />

        </div>
    );
}