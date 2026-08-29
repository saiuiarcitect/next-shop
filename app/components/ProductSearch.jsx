"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function ProductSearch({ products }) {
    const [search, setSearch] = useState("");

    const filteredProducts = products.filter((product) =>
        product.title
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (<>
            <div className="mb-10">
                <label htmlFor="search" className="mb-2 block text-sm font-semibold text-gray-700" > Search Product </label>
                <input id="search" type="text" placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} className=" w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 " /> 
                <p className="mt-2 text-sm text-gray-500"> {filteredProducts.length} products found </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            
            {filteredProducts.map((product) => (
                <div
                    key={product.id}
                    className="
                group
                overflow-hidden
                rounded-xl
                border
                border-gray-200
                bg-white
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-lg
            "
                >
                    {/* Image */}
                    <div className="relative flex h-64 items-center justify-center bg-gray-50 p-6">
                        <Image
                            src={product.thumbnail}
                            alt={product.title}
                            width={250}
                            height={250}
                            className="
                        h-full
                        w-full
                        object-contain
                        transition-transform
                        duration-300
                        group-hover:scale-105
                    "
                        />
                    </div>

                    {/* Content */}
                    <div className="p-5">

                        <p className="text-xs capitalize text-gray-500">
                            {product.category}
                        </p>

                        <h2 className="mt-1 text-lg font-semibold text-gray-900">
                            {product.title}
                        </h2>

                        <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                            {product.description}
                        </p>

                        <div className="mt-3 text-sm text-yellow-500">
                            ★★★★★
                            <span className="ml-2 text-gray-500">
                                {product.rating?.toFixed(1)}
                            </span>
                        </div>

                        <div className="mt-4 flex items-center justify-between">
                            <span className="text-xl font-bold text-gray-900">
                                ₹{product.price}
                            </span>

                            <Link
                                href={`/products/${product.id}`}
                                className="
                            rounded-lg
                            border
                            border-gray-300
                            bg-white
                            px-4
                            py-2
                            text-sm
                            font-semibold
                            text-gray-700
                            transition-all
                            hover:bg-gray-100
                            hover:text-gray-900
                        "
                            >
                                More Details
                            </Link>
                        </div>

                    </div>
                </div>
            ))}
        </div>
    </>
        
    );
}
