'use server'

import { postFetch } from "@/utils/Fetch"
import { cookies } from "next/headers";

interface LoginType {
    status: string,
    message: string,
}

interface LoginOtpType {
    message?: string;
    status?: string;
    user?: {
        id?: number,
        name?: string,
        email?: string,
        cellphone?: string,
    }
}

interface ErorrMessage {
    cellphone: string[];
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


async function login(state: LoginType, formData: FormData) {
    const cellphone = formData.get('cellphone')

    if (cellphone === '') {
        return {
            status: 'error',
            message: 'شماره موبایل الزامی است'
        }
    }

    const pattern = /^(\+98|0)?9\d{9}$/

    if (!pattern.test(cellphone as string)) {
        return {
            status: 'error',
            message: 'فرمت شماره موبایل معتبر نیست'
        }
    }

    const data = await postFetch('/auth/login', { cellphone })

    if (data.status === 'success') {
        (await cookies()).set({
            name: 'login_token',
            value: data.data.login_token,
            httpOnly: true,
            path: '/',
            maxAge: 60 * 60 * 24 * 7, // 1 week
        })

        return {
            status: 'success',
            message: 'کد تایید با موفقیت برای شما ارسال شد'
        }
    } else {
        return {
            status: 'error',
            message: handleError(data.message)
        }
    }
}



async function checkOtp(state: LoginOtpType, formData: FormData) {
    const otp = formData.get('otp')

    if (otp === '') {
        return {
            status: 'error',
            message: 'کد ورود الزامی است'
        }
    }

    const pattern = /^[0-9]{6}$/

    if (!pattern.test(otp as string)) {
        return {
            status: 'error',
            message: 'کد ورود معتبر نیست'
        }
    }

    const token = (await cookies()).get('login_token')

    if (!token) {
        return {
            status: 'error',
            message: 'توکن ورود شما معتبر نیست. بار دیگر تلاش کنید'
        }
    }

    const data = await postFetch('/auth/check-otp', { otp, login_token: token.value })

    if (data.status === 'success') {
        (await cookies()).delete('login_token');

        (await cookies()).set({
            name: 'token',
            value: data.data.token,
            httpOnly: true,
            path: '/',
            maxAge: 60 * 60 * 24 * 7, // 1 week
        })

        return {
            status: 'success',
            message: 'ورود شما با موفقیت انجام شد',
            user: data.data.user
        }

    } else {
        return {
            status: 'error',
            message: handleError(data.message)
        }
    }
}



async function me() {

    const token = (await cookies()).get('token')

    if (!token) {
        return null;
    }

    const data = await postFetch('/auth/me', {}, { 'Authorization': `Bearer ${token.value}` })

    if (data.status === 'success') {
        return {
            user: data.data
        }
    } else {
        return {
            status: 'error',
            message: 'Not Authorized'
        }
    }
}


async function resendOtp() {

    const token = (await cookies()).get('login_token')

    if (!token) {
        return {
            status: 'error',
            message: 'توکن ورود شما معتبر نیست. بار دیگر تلاش کنید'
        }
    }

    const data = await postFetch('/auth/resend-otp', { login_token: token.value })

    if (data.status === 'success') {

        (await cookies()).set({
            name: 'login_token',
            value: data.data.login_token,
            httpOnly: true,
            path: '/',
            maxAge: 60 * 60 * 24 * 7 // 1 week
        })

        return {
            status: 'success',
            message: 'کد دوباره برای شما ارسال شد'
        }
    } else {
        return {
            status: 'error',
            message: handleError(data.message)
        }
    }
}


async function logout() {

    const token = (await cookies()).get('token')

    if (!token) {
        return null;
    }

    const data = await postFetch('/auth/logout', {}, { 'Authorization': `Bearer ${token.value}` })

    if (data.status === 'success') {

        (await cookies()).delete('token')

    } else {
        return {
            message: 'User Forbidden'
        }
    }
}

export { login, checkOtp, me, resendOtp, logout }