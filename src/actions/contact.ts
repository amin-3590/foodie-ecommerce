'use server'

import { postFetch } from "@/utils/Fetch"

interface ContactType {
    status: string,
    message: string
}

interface ErorrMessage {
    name?: string[];
    email?: string[];
    subject?: string[];
    text?: string[];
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

async function createMessage(state: ContactType, formData: FormData) {
    const name = formData.get('name')
    const email = formData.get('email')
    const subject = formData.get('subject')
    const text = formData.get('text')

    if (name === null || email === null || subject === null || text === null) {
        return {
            status: 'error',
            message: 'تمام فیلد ها الزامی هستند'
        }
    }

    const data = await postFetch('/contact-us', { name, email, subject, text })

    if (data.status === 'success') {
        return {
            status: 'success',
            message: 'پیام شما با موفقیت ارسال شد'
        }
    } else {
        return {
            status: 'error',
            message: handleError(data.message)
        }
    }
}

export { createMessage }