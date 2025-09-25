'use client'
import Logout from "@/components/auth/Logout";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ListGroupsLinks() {
    const pathName = usePathname()

    return (
        <div className="list-group">
            <Link href="/profile" className={pathName === '/profile' ? "list-group-item list-group-item-action active" : "list-group-item list-group-item-action"}>
                اطلاعات کاربر
            </Link>

            <Link href="/profile/addresses" className={pathName === '/profile/addresses' ? "list-group-item list-group-item-action active" : "list-group-item list-group-item-action"}>
                آدرس ها
            </Link>

            <Link href="/profile/orders" className={pathName === '/profile/orders' ? "list-group-item list-group-item-action active" : "list-group-item list-group-item-action"}>
                سفارشات
            </Link>

            <Link href="/profile/transactions" className={pathName === '/profile/transactions' ? "list-group-item list-group-item-action active" : "list-group-item list-group-item-action"}>
                تراکنش ها
            </Link>

            <Logout />
        </div >
    );
}