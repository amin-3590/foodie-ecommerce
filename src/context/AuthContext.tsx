'use client'

import { me } from "@/actions/auth";
import React, { createContext, useEffect, useState } from "react";

interface userContextType {
    id?: number,
    name?: string,
    email?: string,
    cellphone?: string,
}

interface CreateContextType {
    user: userContextType | null;
    loginContext: (user: userContextType) => void;
    logoutContext: () => void;
}

const authContext = createContext<CreateContextType>({
    user: null,
    loginContext: () => { },
    logoutContext: () => { }
})

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<userContextType | null>(null)

    useEffect(() => {
        const checkUserLoggin = async () => {
            const user = await me()

            if (user) {
                setUser(user as userContextType)
            } else {
                setUser(null)
            }
        }

        checkUserLoggin()
    }, [])

    const loginContext = (user: userContextType) => {
        setUser(user)
    }

    const logoutContext = () => {
        setUser(null)
    }

    return (
        <authContext.Provider value={{ user, loginContext, logoutContext }}>
            {children}
        </authContext.Provider>
    )
}

export default authContext