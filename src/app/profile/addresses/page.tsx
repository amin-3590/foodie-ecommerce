import CreateAddress from "@/components/profile/addresses/CreateAddress";
import EditAddress from "@/components/profile/addresses/EditAddress";
import { getFetch } from "@/utils/Fetch";
import { cookies } from "next/headers";


export interface AddressType {
    id: number,
    title: string,
    address: string,
    cellphone: string,
    postal_code: string,
    city_id: number;
    province_id: number
}


export default async function AddressesPage() {

    const token = (await cookies()).get('token')
    const data = await getFetch('/profile/addresses', { 'Authorization': `Bearer ${token?.value}` })


    return (
        <>
            <CreateAddress provinces={data.provinces} cities={data.cities} />
            <hr />

            {data.addresses.map((address: AddressType) => (
                <div key={address.id}>
                    <hr />
                    <EditAddress address={address} provinces={data.provinces} cities={data.cities} />
                </div>
            ))}


        </>
    );
}