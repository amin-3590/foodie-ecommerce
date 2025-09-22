import { getFetch } from "@/utils/Fetch";
import Product, { ProductType } from "../products/Product";
import Paginate from "./Paginate";
import { Suspense } from "react";
import Loading from "../Loading";

export default async function ProductList({ params }: { params: string }) {
    const data = await getFetch(`/menu?${params}`)

    const hasProducts = data.products && data.products.length > 0;

    return (
        <div className="col-sm-12 col-lg-9">
            <Suspense fallback={<Loading />}>
                <div className="row gx-3">
                    {hasProducts ? (
                        data.products.map((product: ProductType) => (
                            <div key={product.id} className="col-sm-6 col-lg-4">
                                <Product product={product} />
                            </div>
                        ))
                    ) : (
                        <div className="w-100 d-flex justify-content-center align-items-center py-5">
                            <div className="card border-0 shadow-sm p-4 text-center" style={{ maxWidth: "400px" }}>
                                <i className="bi bi-search fs-1 text-muted mb-3"></i>
                                <h5 className="fw-bold mb-2">محصولی یافت نشد</h5>
                                <p className="text-muted mb-0">لطفاً دوباره تلاش کنید یا دسته‌بندی دیگری را بررسی کنید.</p>
                            </div>
                        </div>
                    )}
                </div>
            </Suspense>

            {hasProducts && (
                <nav className="d-flex justify-content-center mt-5">
                    <Paginate links={data.meta.links} />
                </nav>
            )}
        </div>
    );
}
