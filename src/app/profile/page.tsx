import EditForm from "@/components/profile/EditForm";
import { getFetch } from "@/utils/Fetch";
import { cookies } from "next/headers";

export default async function ProfilePage() {

    const token = (await cookies()).get('token')
    const data = await getFetch('/profile/info', { 'Authorization': `Bearer ${token?.value}` })

    return (
        <EditForm data={data} />
    );
}