'use server'

import { getFetch, postFetch } from "@/utils/Fetch"
import { cookies } from "next/headers";

interface CartType {
    status: string,
    message: string,
    percentage?: number,
    code?: string,
    url?: string;
}

interface ErorrMessage {
    error?: string[],
}

const handleError = (message: ErorrMessage) => {
    const errors: string[] = [];

    Object.keys(message).forEach(key => {
        const messages = message[key as keyof ErorrMessage]
        if (Array.isArray(messages)) {
            messages.forEach(msg => {
                errors.push(msg)
            })
        }
    })
    return errors.join(', ');
}


async function checkCoupon(state: CartType, formData: FormData) {
    const code = formData.get('code')

    if (!code || code === '') {
        return {
            status: 'error',
            message: 'وارد کردن کد کوپن الزامی است'
        }
    }

    const token = (await cookies()).get('token')

    const data = await postFetch('/check-coupon', { code }, { 'Authorization': `Bearer ${token?.value}` })

    if (data.status === 'success') {
        return {
            status: 'success',
            message: 'کد تخفیف با موفقیت برای شما اعمال شد',
            percentage: data.data.percentage,
            code: code.toString()
        }

    } else {
        return {
            status: 'error',
            message: handleError(data.message)
        }
    }
}

async function getAddress() {
    const token = (await cookies()).get('token')

    const data = await getFetch('/user/addresses', { 'Authorization': `Bearer ${token?.value}` })

    return data
}


async function payment(state: CartType, formData: FormData) {
    const address_id = formData.get('address_id')
    const cart = formData.get("cart") as string
    const coupon = formData.get('coupon')

    if (address_id === '') {
        return {
            status: 'error',
            message: 'انتخاب کردن آدرس الزامی است'
        }
    }

    const token = (await cookies()).get('token')

    const data = await postFetch('/payment/send', { cart: JSON.parse(cart), address_id, coupon }, { 'Authorization': `Bearer ${token?.value}` })

    if (data.status === 'success') {

        return {
            status: 'success',
            message: 'در حال ورود به درگاه پرداخت',
            url: data.data.url
        }

    } else {
        return {
            status: 'error',
            message: handleError(data.message)
        }
    }
}


async function paymaentVerify(status: string, trackId: string) {


    const token = (await cookies()).get('token')

    const data = await postFetch('/payment/verify', { status: status, token: trackId }, { 'Authorization': `Bearer ${token?.value}` })

    if (data.status === 'success') {
        return {
            payment: data.data
        }

    } else {
        return {
            status: 'error',
            message: handleError(data.message)
        }
    }
}



export { checkCoupon, getAddress, payment, paymaentVerify }