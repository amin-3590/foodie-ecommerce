'use client'
import { createFormAddress } from "@/actions/profile";
import { CitiesType, ProvincesType } from "./EditAddress";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { Bounce, toast } from "react-toastify";

export default function CreateAddress({ provinces, cities }: { provinces: ProvincesType[], cities: CitiesType[] }) {

    const [stateCreateAddress, formActionCreateAddress, pending] = useActionState(createFormAddress, { status: '', message: '' })
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (stateCreateAddress.status === 'success') {
            toast.success(stateCreateAddress.message, {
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

        } else if (stateCreateAddress.status === 'error') {
            toast.error(stateCreateAddress.message, {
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
    }, [stateCreateAddress])

    const [citiesFilter, setCitiesFilter] = useState(cities.filter(city => city.province_id === provinces[0].id))

    const changeProvince = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setCitiesFilter(cities.filter(city => city.province_id === parseInt(e.target.value)))
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        startTransition(() => {
            formActionCreateAddress(data)
        })
    }

    return (
        <>
            <button className="btn btn-primary" type="button" data-bs-toggle="collapse"
                data-bs-target="#collapseExample">
                ایجاد آدرس جدید
            </button>

            <div className="collapse mt-3" id="collapseExample">
                <form onSubmit={(e) => handleSubmit(e)} ref={formRef} className="card card-body">
                    <div className="row g-4">
                        <div className="col col-md-6">
                            <label className="form-label">عنوان</label>
                            <input name="title" type="text" className="form-control" />
                        </div>
                        <div className="col col-md-6">
                            <label className="form-label">شماره تماس</label>
                            <input name="cellphone" type="text" className="form-control" />
                        </div>
                        <div className="col col-md-6">
                            <label className="form-label">کد پستی</label>
                            <input name="postal_code" type="text" className="form-control" />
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
                            <textarea rows={5} name="address" className="form-control"></textarea>
                        </div>
                    </div>
                    <div>
                        <button disabled={pending} className="btn btn-primary mt-4">
                            {pending && <span className="spinner-border spinner-border-sm" aria-hidden="true"></span>}
                            ایجاد
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}