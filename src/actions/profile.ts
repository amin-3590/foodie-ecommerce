'use server'

import { postFetch } from "@/utils/Fetch"
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

interface ProfileType {
    status: string,
    message: string,
}

interface ErorrMessage {
    name?: string[],
    email?: string[],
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


async function editForm(state: ProfileType, formData: FormData) {
    const name = formData.get('name')
    const email = formData.get('email')

    if (name === '') {
        return {
            status: 'error',
            message: 'فیلد نام و نام خانوادگی الزامی است'
        }
    }

    if (email === '') {
        return {
            status: "error",
            message: "ایمیل الزامی است",
        };
    }

    const token = (await cookies()).get('token')

    const data = await postFetch('/profile/info/edit', { name, email }, { 'Authorization': `Bearer ${token?.value}` })

    if (data.status === 'success') {
        revalidatePath('/profile')

        return {
            status: 'success',
            message: 'اطلاعات شما با موفقیت ویرایش شد',
        }
    } else {
        return {
            status: 'error',
            message: handleError(data.message)
        }
    }
}


async function editFormAddress(state: ProfileType, formData: FormData) {
    const title = formData.get('title')
    const cellphone = formData.get('cellphone')
    const postal_code = formData.get('postal_code')
    const province_id = formData.get('province_id')
    const city_id = formData.get('city_id')
    const address = formData.get('address')
    const address_id = formData.get('address_id')

    if (title === '') {
        return {
            status: 'error',
            message: 'فیلد عنوان الزامی است'
        }
    }

    if (address === '') {
        return {
            status: 'error',
            message: 'فیلد آدرس الزامی است'
        }
    }

    const cellPhonePattern = /^(\+98|0)?9\d{9}$/i;

    if (cellphone === "" || !cellPhonePattern.test(cellphone as string)) {
        return {
            status: "error",
            message: "شماره ی تلفن معتبر نیست",
        };
    }

    const postalCodePattern = /^\d{5}[-]?\d{5}$/i;

    if (postal_code === "" || !postalCodePattern.test(postal_code as string)) {
        return {
            status: "error",
            message: "کد پستی معتبر نیست",
        };
    }

    const token = (await cookies()).get('token')

    const data = await postFetch('/profile/addresses/edit', { title, cellphone, postal_code, province_id, city_id, address, address_id }, { 'Authorization': `Bearer ${token?.value}` })

    if (data.status === 'success') {
        revalidatePath('/profile/addresses')

        return {
            status: 'success',
            message: 'آدرس شما با موفقیت ویرایش شد'
        }
    } else {
        return {
            status: 'error',
            message: handleError(data.message)
        }
    }
}


async function createFormAddress(state: ProfileType, formData: FormData) {
    const title = formData.get('title')
    const cellphone = formData.get('cellphone')
    const postal_code = formData.get('postal_code')
    const province_id = formData.get('province_id')
    const city_id = formData.get('city_id')
    const address = formData.get('address')

    if (title === '') {
        return {
            status: 'error',
            message: 'فیلد عنوان الزامی است'
        }
    }

    if (address === '') {
        return {
            status: 'error',
            message: 'فیلد آدرس الزامی است'
        }
    }

    const cellPhonePattern = /^(\+98|0)?9\d{9}$/i;

    if (cellphone === "" || !cellPhonePattern.test(cellphone as string)) {
        return {
            status: "error",
            message: "شماره ی تلفن معتبر نیست",
        };
    }

    const postalCodePattern = /^\d{5}[-]?\d{5}$/i;

    if (postal_code === "" || !postalCodePattern.test(postal_code as string)) {
        return {
            status: "error",
            message: "کد پستی معتبر نیست",
        };
    }

    const token = (await cookies()).get('token')

    const data = await postFetch('/profile/addresses/create', { title, cellphone, postal_code, province_id, city_id, address }, { 'Authorization': `Bearer ${token?.value}` })

    if (data.status === 'success') {
        revalidatePath('/profile/addresses')

        return {
            status: 'success',
            message: 'آدرس شما با موفقیت ثبت شد',
        }
    } else {
        return {
            status: 'error',
            message: handleError(data.message)
        }
    }
}


async function deleteFormAddress(state: ProfileType, formData: FormData) {
    const address_id = formData.get('address_id')

    const token = (await cookies()).get('token')

    const data = await postFetch('/profile/addresses/delete', { address_id }, { 'Authorization': `Bearer ${token?.value}` })

    if (data.status === 'success') {
        revalidatePath('/profile/addresses')

        return {
            status: 'success',
            message: 'آدرس شما با موفقیت حذف شد',
        }
    } else {
        return {
            status: 'error',
            message: handleError(data.message)
        }
    }
}

export { editForm, editFormAddress, createFormAddress, deleteFormAddress }