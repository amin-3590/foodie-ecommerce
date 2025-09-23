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


export { editForm }