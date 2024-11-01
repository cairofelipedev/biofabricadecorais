import { usePage, Head } from '@inertiajs/react';
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import DonutChart from "@/Components/Dashboard/DonutChart";
import DonutContacts from "@/Components/Dashboard/DonutContacts";
import ColumnChartContacts from "@/Components/Dashboard/ColumnChartContacts";
import LineChart from '@/Components/Dashboard/LineChart';
export default function Dashboard({ auth }) {
    const { typeCounts, contactCounts, dailyPayments } = usePage().props;
    console.log("Type Counts:", typeCounts);
    console.log("Contact Counts:", contactCounts);

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Dashboard - Tipo de Clientes e Contatos" />
            <div className="mx-5 sm:px-6 lg:px-8 py-2 bg-white sm:rounded-lg shadow-md mt-5">
                <h1 className="font-semibold text-xl">PLATAFORMA BFC</h1>

                <div className="flex justify-around pt-5 px-5">
                    <div>
                        <h1 className="font-semibold">Clientes</h1>
                        <DonutChart data={typeCounts} />
                    </div>

                    <div>
                        <h1 className="font-semibold">Prospecção</h1>
                        <DonutContacts data={contactCounts} />
                    </div>
                </div>
                <div className="flex justify-around pt-5 px-5">
                    <div>
                        <h1 className="font-semibold">Leads</h1>
                        <ColumnChartContacts data={contactCounts} />
                    </div>
                    <div>
                        <h1 className="font-semibold">Pagamentos</h1>
                        <LineChart data={dailyPayments} />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
