'use client'

import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface LinksType {
    label: string,
    active: boolean
}

export default function Paginate({ links }: { links: LinksType[] }) {

    const pathName = usePathname()
    const router = useRouter()
    const searchParams = useSearchParams()

    const handlePage = (page: string) => {
        const params = new URLSearchParams(searchParams)
        params.set('page', page)

        router.replace(`${pathName}?${params.toString()}`)
    }

    return (
        <ul className="pagination">
            {links.slice(1, -1).map((link, index) => (
                <li key={index} onClick={() => handlePage(link.label)} className={link.active ? "page-item active" : 'page-item'}>
                    <a className="page-link cursor-pointer">{link.label}</a>
                </li>
            ))}
        </ul>
    );
}