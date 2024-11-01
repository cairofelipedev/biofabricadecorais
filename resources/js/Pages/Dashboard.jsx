import { usePage, Head } from '@inertiajs/react';
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import DonutChart from "@/Components/Dashboard/DonutChart";

export default function Dashboard({ auth }) {
    const { typeCounts } = usePage().props;
    console.log(typeCounts)
    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Dashboard - Tipo de Clientes" />
            <div className="mx-5 sm:px-6 lg:px-8 py-2 bg-white sm:rounded-lg shadow-md mt-5">
            <h1 className="font-semibold text-xl">PLATAFORMA BFC</h1>
                <div className="flex justify-center pt-5 px-5">
                    <div>
                        <h1 className="font-semibold">Clientes</h1>
                        <DonutChart data={typeCounts} />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
