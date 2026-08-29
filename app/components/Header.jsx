import Link from "next/link";

export default function Header() {
    return <>
        <nav className="relative bg-white border-b-2 border-gray-300 text-gray-900">
            <div className="container mx-auto flex justify-between">
                <div className="relative block p-4 lg:p-6 text-xl text-blue-600 font-bold">NextShop-STH</div>
                <ul className="flex p-3">
                    <li>
                        <Link href={'../products'} className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-800 transition-colors duration-200 hover:bg-gray-200 hover:text-gray-900">
                            Products
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    </>
}