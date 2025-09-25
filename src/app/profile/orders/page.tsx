import Paginate from "@/components/profile/orders/Paginate";
import Table from "@/components/profile/orders/Table";
import { getFetch } from "@/utils/Fetch";
import { cookies } from "next/headers";

export default async function OrdersPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {

    const params = new URLSearchParams()
    const resolveParams = (await searchParams)

    if (resolveParams.page) {
        params.set('page', resolveParams.page.toString())
    }

    const token = (await cookies()).get('token')
    const data = await getFetch(`/profile/orders?${params.toString()}`, { 'Authorization': `Bearer ${token?.value}` })

    return (
        <>
            <div className="table-responsive">
                <table className="table align-middle">
                    <thead>
                        <tr>
                            <th>شماره سفارش</th>
                            <th>آدرس</th>
                            <th>وضعیت</th>
                            <th>وضعیت پرداخت</th>
                            <th>قیمت کل</th>
                            <th>تاریخ</th>
                            <th></th>
                        </tr>
                    </thead>
                    <Table orders={data.orders} />
                </table>
            </div>
            <nav className="d-flex justify-content-center mt-5">
                <Paginate links={data.meta.links} />
            </nav>
        </>
    );
}