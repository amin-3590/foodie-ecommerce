import Loading from "@/components/Loading";
import Paginate from "@/components/profile/Paginate";
import Table from "@/components/profile/orders/Table";
import { getFetch } from "@/utils/Fetch";
import { cookies } from "next/headers";
import { Suspense } from "react";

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
            <Suspense fallback={<Loading />}>
                <Table orders={data.orders} />
                <nav className="d-flex justify-content-center mt-5">
                    <Paginate links={data.meta.links} />
                </nav>
            </Suspense>


        </>
    );
}