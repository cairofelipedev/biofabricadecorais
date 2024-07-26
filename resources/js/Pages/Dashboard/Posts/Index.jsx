import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import ModalPost from './ModalPost';
import PostList from './Posts';

export default function Posts({ auth }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-10">
                        <div className='flex justify-between'>
                            <h1 className='font-versus-medium text-[36px] text-[#7f5ce6]'>MATERIAL</h1>
                            <ModalPost />
                        </div>
                        <PostList />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
