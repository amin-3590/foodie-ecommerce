import CategoriesList from "@/components/menu/CategoriesList";
import ProductList from "@/components/menu/ProductList";
import Search from "@/components/menu/Search";
import Sort from "@/components/menu/Sort";
import { getFetch } from "@/utils/Fetch";

export default async function MenuPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {

    const params = new URLSearchParams()
    const resolveParams = (await searchParams)

    const categories = await getFetch('/categories')

    if (resolveParams.page) {
        params.set('page', resolveParams.page.toString())
    }

    if (resolveParams.search) {
        params.set('search', resolveParams.search.toString())
    }

    if (resolveParams.category) {
        params.set('category', resolveParams.category.toString())
    }

    if (resolveParams.sortBy) {
        params.set('sortBy', resolveParams.sortBy.toString())
    }

    return (
        <section className="food_section layout_padding">
            <div className="container">
                <div className="row">
                    <div className="col-sm-12 col-lg-3">

                        <Search />

                        <hr />

                        <CategoriesList categories={categories} />

                        <hr />

                        <Sort />

                        {params.has('category') || params.has('sortBy') ? (
                            <div className="mt-4">
                                <a href='/menu' className="btn btn-dark p-2">حذف فیلترها</a>
                            </div>
                        ) : ''}


                    </div>
                    <ProductList params={params.toString()} />
                </div>
            </div>
        </section>
    );
}