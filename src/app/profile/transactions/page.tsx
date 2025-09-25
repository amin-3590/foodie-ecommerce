import Loading from "@/components/Loading"
import Paginate from "@/components/profile/Paginate"
import Table from "@/components/profile/transactions/Table"
import { getFetch } from "@/utils/Fetch"
import { cookies } from "next/headers"
import { Suspense } from "react"

export default async function TransactionsPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {

    const params = new URLSearchParams()
    const resolveParams = (await searchParams)

    if (resolveParams.page) {
        params.set('page', resolveParams.page.toString())
    }

    const token = (await cookies()).get('token')
    const data = await getFetch(`/profile/transactions?${params.toString()}`, { 'Authorization': `Bearer ${token?.value}` })

    return (
        <>
            <Suspense fallback={<Loading />}>
                <Table transactions={data.transactions} />
                <nav className="d-flex justify-content-center mt-5">
                    <Paginate links={data.meta.links} />
                </nav>
            </Suspense>
        </>
    );
}