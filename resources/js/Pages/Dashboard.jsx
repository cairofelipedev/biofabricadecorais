import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import Atividades from "@/Components/Dashboard/Atividades";
import { IoMdSettings } from "react-icons/io";

export default function Dashboard({ auth }) {
    console.log(auth.user);
    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Dashboard - Tipo de Clientes e Contatos" />
            <div className="mx-5 sm:px-6 lg:px-8 py-2 mt-5 flex justify-between">
                <h1>Bem vindo! {auth.user.name} </h1>
                <Link href="/profile">
                    <IoMdSettings />
                </Link>
            </div>
            <div className="mx-5 sm:px-6 lg:px-8 py-2 bg-white sm:rounded-lg shadow-md mt-5">
                <Atividades userId={auth.user.id} />
            </div>
        </AuthenticatedLayout>
    );
}
