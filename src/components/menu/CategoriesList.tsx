'use client'

import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface CategoriesType {
    id: number;
    name: string;
}

interface CategoriesListType {
    categories: CategoriesType[];
}

export default function CategoriesList({ categories }: CategoriesListType) {

    const pathName = usePathname()
    const router = useRouter()
    const searchParams = useSearchParams()

    const activeCategory = searchParams.get("category")

    const handleCategory = (id: number) => {
        const params = new URLSearchParams(searchParams)
        params.delete('page')
        params.set('category', id.toString())

        router.replace(`${pathName}?${params.toString()}`)
    }

    return (
        <div className="filter-list">
            <div className="form-label">
                دسته بندی
            </div>
            <ul>
                {categories.map((category: CategoriesType) => (
                    <li key={category.id} onClick={() => handleCategory(category.id)} className={activeCategory === category.id.toString() ? "my-2 cursor-pointer filter-list-active" : "my-2 cursor-pointer"}>{category.name}</li>
                ))}
            </ul>
        </div>
    );
}