'use client'
import { logout } from "@/actions/auth";
import authContext from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useContext } from "react";
import { toast } from "react-toastify";

export default function Logout() {

    const router = useRouter()
    const { logoutContext } = useContext(authContext)

    return (
        <button className="list-group-item list-group-item-action" onClick={async () => {
            await logout();
            router.push('/');
            logoutContext();
            toast.success('از حساب کاربری خود خارج شدید')
        }}>
            خروج
        </button>
    );
}