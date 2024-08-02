import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import React, { useState } from 'react';
import { Link } from '@inertiajs/react';


export default function Dashboard({ auth }) {

    const [modalIsOpen, setModalIsOpen] = useState(false);

    const openModal = () => {
        setModalIsOpen(true);
    };

    const closeModal = () => {
        setModalIsOpen(false);
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
        >
            <Head title="Dashboard" />

            <div className="py-6">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <h1 className='font-versus-medium text-[40px] text-acaipurple mt-[40px]'>Dashboard</h1>
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-10">
                        {/* <h1 className='font-versus-medium text-[40px] text-acaipurple'>Avisos</h1>
                        <div className="text-gray-500 text-lg">Nenhum cadastro no momento</div> */}
                        <div className="pt-5">
                            <div className="grid justify-center gap-[16px] xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 h-32">
                                <div className='bg-bfcblue text-white text-xl rounded w-64 flex justify-center items-center'>
                                    <Link href="/">
                                        Produtos
                                    </Link>
                                </div>
                                <div className='bg-bfcblue text-white text-xl rounded w-64 flex justify-center items-center'>
                                    <Link href="/">
                                        Reservas
                                    </Link>
                                </div>
                                <div className='bg-bfcblue text-white text-xl rounded w-64 flex justify-center items-center'>
                                    <Link href="/">
                                        Adoção
                                    </Link>
                                </div>
                                <div className='bg-bfcblue text-white text-xl rounded w-64 flex justify-center items-center'>
                                    <Link href="/">
                                        DASH4
                                    </Link>
                                </div>
                                <div className='bg-bfcblue text-white text-xl rounded w-64 flex justify-center items-center'>
                                    <Link href="/">
                                        DASH5
                                    </Link>
                                </div>
                                <div className='bg-bfcblue text-white text-xl rounded w-64 flex justify-center items-center'>
                                    <Link href="/">
                                        DASH6
                                    </Link>
                                </div>
                                <div className='bg-bfcblue text-white text-xl rounded w-64 flex justify-center items-center'>
                                    <Link href="/">
                                        DASH7
                                    </Link>
                                </div>
                                <div className='bg-bfcblue text-white text-xl rounded w-64 flex justify-center items-center'>
                                    <Link href="/">
                                        DASH8
                                    </Link>
                                </div>

                                {/* <article onClick={openModal} className='cursor-pointer'>
                                    <div>
                                        <div className="grid grid-col-2">
                                            <img src="/images/franqueado4.jpg" className="w-full" />
                                            <div className="flex justify-between relative bottom-[44px] px-2">
                                                <div>
                                                    <button className="font-criteria flex gap-[8px] p-2 bg-[#fff] rounded-full text-[13px] box-border px-[10px] align-middle">
                                                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 3.5C0 2.39688 0.896875 1.5 2 1.5H14C15.1031 1.5 16 2.39688 16 3.5V13.5C16 14.6031 15.1031 15.5 14 15.5H2C0.896875 15.5 0 14.6031 0 13.5V3.5ZM10.1187 6.82812C9.97812 6.62187 9.74687 6.5 9.5 6.5C9.25313 6.5 9.01875 6.62187 8.88125 6.82812L6.1625 10.8156L5.33437 9.78125C5.19062 9.60312 4.975 9.5 4.75 9.5C4.525 9.5 4.30625 9.60312 4.16563 9.78125L2.16563 12.2812C1.98438 12.5063 1.95 12.8156 2.075 13.075C2.2 13.3344 2.4625 13.5 2.75 13.5H5.75H6.75H13.25C13.5281 13.5 13.7844 13.3469 13.9125 13.1C14.0406 12.8531 14.025 12.5562 13.8687 12.3281L10.1187 6.82812ZM3.5 6.5C3.89782 6.5 4.27936 6.34196 4.56066 6.06066C4.84196 5.77936 5 5.39782 5 5C5 4.60218 4.84196 4.22064 4.56066 3.93934C4.27936 3.65804 3.89782 3.5 3.5 3.5C3.10218 3.5 2.72064 3.65804 2.43934 3.93934C2.15804 4.22064 2 4.60218 2 5C2 5.39782 2.15804 5.77936 2.43934 6.06066C2.72064 6.34196 3.10218 6.5 3.5 6.5Z" fill="#602380" /></svg>
                                                        Imagem
                                                    </button>
                                                </div>
                                                <div>
                                                    <div>
                                                        <button className="p-2 bg-acaipurple rounded-full text-sm">
                                                            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <g clip-path="url(#clip0_206_140)">
                                                                    <path d="M15.8476 6.36441C15.8476 5.81198 15.399 5.36341 14.8466 5.36341L7.77552 5.36341C7.22309 5.36341 6.77452 5.81198 6.77452 6.36441C6.77452 6.91684 7.22309 7.36541 7.77552 7.36541L12.4358 7.3632L5.65641 14.1426C5.26529 14.5337 5.26529 15.1657 5.65641 15.5568C6.04753 15.9479 6.6795 15.9479 7.07062 15.5568L13.8478 8.77962L13.85 13.4355C13.85 13.9879 14.2986 14.4365 14.851 14.4365C15.4034 14.4365 15.852 13.9879 15.852 13.4355L15.852 6.36441H15.8476Z" fill="white" />
                                                                </g>
                                                                <defs>
                                                                    <clipPath id="clip0_206_140">
                                                                        <rect width="14" height="16" fill="white" transform="translate(0 9.90039) rotate(-45)" />
                                                                    </clipPath>
                                                                </defs>
                                                            </svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="relative bottom-10 pt-5 p-[10px]">
                                            <h1 className='text-[#300C43] font-semibold'>
                                                Coleção Wesley Safadão - Abril de 2024
                                            </h1>
                                            <div className="flex justify-between pt-[10px]">
                                                <div>
                                                    <button className="p-2 bg-purple-100 rounded-full text-[13px] box-border px-[20px]">17/04/2023</button>
                                                </div>
                                                <div>
                                                    <div>
                                                        <button className="p-2 bg-purple-100 rounded-full text-[13px] box-border px-[20px]">5 MB</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </article> */}

                                {/* <article onClick={openModal} className='cursor-pointer'>
                                    <div>
                                        <div className="">
                                            <img src="/images/franqueado4.jpg" className="w-full" />
                                            <div className="flex justify-between relative bottom-[44px] px-2">
                                                <div>
                                                    <button className="font-criteria flex gap-[8px] p-2 bg-[#fff] rounded-full text-[13px] box-border px-[10px] align-middle">
                                                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 3.5C0 2.39688 0.896875 1.5 2 1.5H14C15.1031 1.5 16 2.39688 16 3.5V13.5C16 14.6031 15.1031 15.5 14 15.5H2C0.896875 15.5 0 14.6031 0 13.5V3.5ZM10.1187 6.82812C9.97812 6.62187 9.74687 6.5 9.5 6.5C9.25313 6.5 9.01875 6.62187 8.88125 6.82812L6.1625 10.8156L5.33437 9.78125C5.19062 9.60312 4.975 9.5 4.75 9.5C4.525 9.5 4.30625 9.60312 4.16563 9.78125L2.16563 12.2812C1.98438 12.5063 1.95 12.8156 2.075 13.075C2.2 13.3344 2.4625 13.5 2.75 13.5H5.75H6.75H13.25C13.5281 13.5 13.7844 13.3469 13.9125 13.1C14.0406 12.8531 14.025 12.5562 13.8687 12.3281L10.1187 6.82812ZM3.5 6.5C3.89782 6.5 4.27936 6.34196 4.56066 6.06066C4.84196 5.77936 5 5.39782 5 5C5 4.60218 4.84196 4.22064 4.56066 3.93934C4.27936 3.65804 3.89782 3.5 3.5 3.5C3.10218 3.5 2.72064 3.65804 2.43934 3.93934C2.15804 4.22064 2 4.60218 2 5C2 5.39782 2.15804 5.77936 2.43934 6.06066C2.72064 6.34196 3.10218 6.5 3.5 6.5Z" fill="#602380" /></svg>
                                                        Imagem
                                                    </button>
                                                </div>
                                                <div>
                                                    <div>
                                                        <button className="p-2 bg-acaipurple rounded-full text-sm">
                                                            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <g clip-path="url(#clip0_206_140)">
                                                                    <path d="M15.8476 6.36441C15.8476 5.81198 15.399 5.36341 14.8466 5.36341L7.77552 5.36341C7.22309 5.36341 6.77452 5.81198 6.77452 6.36441C6.77452 6.91684 7.22309 7.36541 7.77552 7.36541L12.4358 7.3632L5.65641 14.1426C5.26529 14.5337 5.26529 15.1657 5.65641 15.5568C6.04753 15.9479 6.6795 15.9479 7.07062 15.5568L13.8478 8.77962L13.85 13.4355C13.85 13.9879 14.2986 14.4365 14.851 14.4365C15.4034 14.4365 15.852 13.9879 15.852 13.4355L15.852 6.36441H15.8476Z" fill="white" />
                                                                </g>
                                                                <defs>
                                                                    <clipPath id="clip0_206_140">
                                                                        <rect width="14" height="16" fill="white" transform="translate(0 9.90039) rotate(-45)" />
                                                                    </clipPath>
                                                                </defs>
                                                            </svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="relative bottom-10 pt-5 p-[10px]">
                                            <h1 className='text-[#300C43] font-semibold'>
                                                Coleção Wesley Safadão - Abril de 2024
                                            </h1>
                                            <div className="flex justify-between pt-[10px]">
                                                <div>
                                                    <button className="p-2 bg-purple-100 rounded-full text-[13px] box-border px-[20px]">17/04/2023</button>
                                                </div>
                                                <div>
                                                    <div>
                                                        <button className="p-2 bg-purple-100 rounded-full text-[13px] box-border px-[20px]">5 MB</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </article> */}

                                {/* <article onClick={openModal} className='cursor-pointer'>
                                    <div>
                                        <div className="">
                                            <img src="/images/franqueado4.jpg" className="w-full" />
                                            <div className="flex justify-between relative bottom-[44px] px-2">
                                                <div>
                                                    <button className="font-criteria flex gap-[8px] p-2 bg-[#fff] rounded-full text-[13px] box-border px-[10px] align-middle">
                                                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 3.5C0 2.39688 0.896875 1.5 2 1.5H14C15.1031 1.5 16 2.39688 16 3.5V13.5C16 14.6031 15.1031 15.5 14 15.5H2C0.896875 15.5 0 14.6031 0 13.5V3.5ZM10.1187 6.82812C9.97812 6.62187 9.74687 6.5 9.5 6.5C9.25313 6.5 9.01875 6.62187 8.88125 6.82812L6.1625 10.8156L5.33437 9.78125C5.19062 9.60312 4.975 9.5 4.75 9.5C4.525 9.5 4.30625 9.60312 4.16563 9.78125L2.16563 12.2812C1.98438 12.5063 1.95 12.8156 2.075 13.075C2.2 13.3344 2.4625 13.5 2.75 13.5H5.75H6.75H13.25C13.5281 13.5 13.7844 13.3469 13.9125 13.1C14.0406 12.8531 14.025 12.5562 13.8687 12.3281L10.1187 6.82812ZM3.5 6.5C3.89782 6.5 4.27936 6.34196 4.56066 6.06066C4.84196 5.77936 5 5.39782 5 5C5 4.60218 4.84196 4.22064 4.56066 3.93934C4.27936 3.65804 3.89782 3.5 3.5 3.5C3.10218 3.5 2.72064 3.65804 2.43934 3.93934C2.15804 4.22064 2 4.60218 2 5C2 5.39782 2.15804 5.77936 2.43934 6.06066C2.72064 6.34196 3.10218 6.5 3.5 6.5Z" fill="#602380" /></svg>
                                                        Imagem
                                                    </button>
                                                </div>
                                                <div>
                                                    <div>
                                                        <button className="p-2 bg-acaipurple rounded-full text-sm">
                                                            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <g clip-path="url(#clip0_206_140)">
                                                                    <path d="M15.8476 6.36441C15.8476 5.81198 15.399 5.36341 14.8466 5.36341L7.77552 5.36341C7.22309 5.36341 6.77452 5.81198 6.77452 6.36441C6.77452 6.91684 7.22309 7.36541 7.77552 7.36541L12.4358 7.3632L5.65641 14.1426C5.26529 14.5337 5.26529 15.1657 5.65641 15.5568C6.04753 15.9479 6.6795 15.9479 7.07062 15.5568L13.8478 8.77962L13.85 13.4355C13.85 13.9879 14.2986 14.4365 14.851 14.4365C15.4034 14.4365 15.852 13.9879 15.852 13.4355L15.852 6.36441H15.8476Z" fill="white" />
                                                                </g>
                                                                <defs>
                                                                    <clipPath id="clip0_206_140">
                                                                        <rect width="14" height="16" fill="white" transform="translate(0 9.90039) rotate(-45)" />
                                                                    </clipPath>
                                                                </defs>
                                                            </svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="relative bottom-10 pt-5 p-[10px]">
                                            <h1 className='text-[#300C43] font-semibold'>
                                                Coleção Wesley Safadão - Abril de 2024
                                            </h1>
                                            <div className="flex justify-between pt-[10px]">
                                                <div>
                                                    <button className="p-2 bg-purple-100 rounded-full text-[13px] box-border px-[20px]">17/04/2023</button>
                                                </div>
                                                <div>
                                                    <div>
                                                        <button className="p-2 bg-purple-100 rounded-full text-[13px] box-border px-[20px]">5 MB</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                                
                                <article onClick={openModal} className='cursor-pointer'>
                                    <div>
                                        <div className="">
                                            <img src="/images/franqueado4.jpg" className="w-full" />
                                            <div className="flex justify-between relative bottom-[44px] px-2">
                                                <div>
                                                    <button className="font-criteria flex gap-[8px] p-2 bg-[#fff] rounded-full text-[13px] box-border px-[10px] align-middle">
                                                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 3.5C0 2.39688 0.896875 1.5 2 1.5H14C15.1031 1.5 16 2.39688 16 3.5V13.5C16 14.6031 15.1031 15.5 14 15.5H2C0.896875 15.5 0 14.6031 0 13.5V3.5ZM10.1187 6.82812C9.97812 6.62187 9.74687 6.5 9.5 6.5C9.25313 6.5 9.01875 6.62187 8.88125 6.82812L6.1625 10.8156L5.33437 9.78125C5.19062 9.60312 4.975 9.5 4.75 9.5C4.525 9.5 4.30625 9.60312 4.16563 9.78125L2.16563 12.2812C1.98438 12.5063 1.95 12.8156 2.075 13.075C2.2 13.3344 2.4625 13.5 2.75 13.5H5.75H6.75H13.25C13.5281 13.5 13.7844 13.3469 13.9125 13.1C14.0406 12.8531 14.025 12.5562 13.8687 12.3281L10.1187 6.82812ZM3.5 6.5C3.89782 6.5 4.27936 6.34196 4.56066 6.06066C4.84196 5.77936 5 5.39782 5 5C5 4.60218 4.84196 4.22064 4.56066 3.93934C4.27936 3.65804 3.89782 3.5 3.5 3.5C3.10218 3.5 2.72064 3.65804 2.43934 3.93934C2.15804 4.22064 2 4.60218 2 5C2 5.39782 2.15804 5.77936 2.43934 6.06066C2.72064 6.34196 3.10218 6.5 3.5 6.5Z" fill="#602380" /></svg>
                                                        Imagem
                                                    </button>
                                                </div>
                                                <div>
                                                    <div>
                                                        <button className="p-2 bg-acaipurple rounded-full text-sm">
                                                            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <g clip-path="url(#clip0_206_140)">
                                                                    <path d="M15.8476 6.36441C15.8476 5.81198 15.399 5.36341 14.8466 5.36341L7.77552 5.36341C7.22309 5.36341 6.77452 5.81198 6.77452 6.36441C6.77452 6.91684 7.22309 7.36541 7.77552 7.36541L12.4358 7.3632L5.65641 14.1426C5.26529 14.5337 5.26529 15.1657 5.65641 15.5568C6.04753 15.9479 6.6795 15.9479 7.07062 15.5568L13.8478 8.77962L13.85 13.4355C13.85 13.9879 14.2986 14.4365 14.851 14.4365C15.4034 14.4365 15.852 13.9879 15.852 13.4355L15.852 6.36441H15.8476Z" fill="white" />
                                                                </g>
                                                                <defs>
                                                                    <clipPath id="clip0_206_140">
                                                                        <rect width="14" height="16" fill="white" transform="translate(0 9.90039) rotate(-45)" />
                                                                    </clipPath>
                                                                </defs>
                                                            </svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="relative bottom-10 pt-5 p-[10px]">
                                            <h1 className='text-[#300C43] font-semibold'>
                                                Coleção Wesley Safadão - Abril de 2024
                                            </h1>
                                            <div className="flex justify-between pt-[10px]">
                                                <div>
                                                    <button className="p-2 bg-purple-100 rounded-full text-[13px] box-border px-[20px]">17/04/2023</button>
                                                </div>
                                                <div>
                                                    <div>
                                                        <button className="p-2 bg-purple-100 rounded-full text-[13px] box-border px-[20px]">5 MB</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </article> */}
                            </div>
                            {/* More Button
                            <div className='flex justify-center w-[100%]'>
                                <button className='flex justify-center items-center bg-[#7f5ce6] hover:bg-[#4c1967] rounded-full w-[60px] h-[60px] duration-[.3s]'>
                                    <svg className='h-[16px] fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32V224H48c-17.7 0-32 14.3-32 32s14.3 32 32 32H192V432c0 17.7 14.3 32 32 32s32-14.3 32-32V288H400c17.7 0 32-14.3 32-32s-14.3-32-32-32H256V80z"/></svg>
                                </button>
                            </div> */}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}


