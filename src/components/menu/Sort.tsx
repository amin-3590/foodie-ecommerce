'use client'

import { usePathname, useRouter, useSearchParams } from "next/navigation"

export default function Sort() {

    const pathName = usePathname()
    const router = useRouter()
    const searchParams = useSearchParams()

    const activeSort = searchParams.get("sortBy")

    const handleSort = (value: string) => {
        const params = new URLSearchParams(searchParams)
        params.delete('page')
        params.set('sortBy', value)

        router.replace(`${pathName}?${params.toString()}`)
    }
    return (
        <div>
            <label className="form-label">مرتب سازی</label>
            <div className="form-check my-2">
                <input checked={activeSort === 'max'} onChange={() => handleSort('max')} className='form-check-input' type="radio" name="flexRadioDefault" />
                <label className="form-check-label cursor-pointer">
                    بیشترین قیمت
                </label>
            </div>
            <div className="form-check my-2">
                <input checked={activeSort === 'min'} onChange={() => handleSort('min')} className="form-check-input" type="radio" name="flexRadioDefault" />
                <label className="form-check-label cursor-pointer">
                    کمترین قیمت
                </label>
            </div>
            <div className="form-check my-2">
                <input checked={activeSort === 'bestseller'} onChange={() => handleSort('bestseller')} className="form-check-input" type="radio" name="flexRadioDefault" />
                <label className="form-check-label cursor-pointer">
                    پرفروش ترین
                </label>
            </div>
            <div className="form-check my-2">
                <input checked={activeSort === 'sale'} onChange={() => handleSort('sale')} className="form-check-input" type="radio" name="flexRadioDefault" />
                <label className="form-check-label cursor-pointer">
                    با تخفیف
                </label>
            </div>
        </div>
    );
}