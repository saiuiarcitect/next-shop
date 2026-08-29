
import Image from "next/image";
import Link from "next/link";

export default async function ProductDetails({ params }: any) {
    const { id } = await params;

    const response = await fetch(
        `https://dummyjson.com/products/${id}`,
        {
            cache: "no-store",
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch product");
    }

    const product = await response.json();

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-10">

            {/* Breadcrumb */}
            <div className="mx-auto mb-6 max-w-6xl">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Link
                        href="/"
                        className="hover:text-blue-600"
                    >
                        Home
                    </Link>

                    <span>/</span>

                    <Link
                        href="/products"
                        className="hover:text-blue-600"
                    >
                        Products
                    </Link>

                    <span>/</span>

                    <span className="text-gray-900">
                        {product.title}
                    </span>
                </div>
            </div>

            {/* Product Details Card */}
            <section className="mx-auto max-w-6xl">

                <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm md:grid-cols-2">

                    {/* Product Image */}
                    <div className="flex min-h-[450px] items-center justify-center bg-gray-50 p-8">

                        <Image
                            src={product.thumbnail}
                            alt={product.title}
                            width={500}
                            height={500}
                            priority
                            className="h-[400px] w-full object-contain"
                        />

                    </div>

                    {/* Product Information */}
                    <div className="flex flex-col justify-center p-8 lg:p-12">

                        {/* Category */}
                        <p className="text-sm font-medium capitalize text-blue-600">
                            {product.category}
                        </p>

                        {/* Title */}
                        <h1 className="mt-2 text-3xl font-bold text-gray-900">
                            {product.title}
                        </h1>

                        {/* Rating */}
                        <div className="mt-4 flex items-center gap-2">

                            <span className="text-yellow-500">
                                ★★★★★
                            </span>

                            <span className="text-sm text-gray-500">
                                {product.rating?.toFixed(1)} / 5
                            </span>

                        </div>

                        {/* Price */}
                        <div className="mt-6 flex items-center gap-4">

                            <span className="text-3xl font-bold text-gray-900">
                                ₹{product.price}
                            </span>

                            {product.discountPercentage && (
                                <span className="rounded-md bg-red-100 px-2 py-1 text-sm font-semibold text-red-600">
                                    {Math.round(
                                        product.discountPercentage
                                    )}
                                    % OFF
                                </span>
                            )}

                        </div>

                        {/* Description */}
                        <p className="mt-6 leading-7 text-gray-600">
                            {product.description}
                        </p>

                        {/* Stock */}
                        <div className="mt-6 flex items-center gap-2">

                            <span
                                className={`h-2.5 w-2.5 rounded-full ${
                                    product.stock > 0
                                        ? "bg-green-500"
                                        : "bg-red-500"
                                }`}
                            />

                            <span className="text-sm font-medium text-gray-700">
                                {product.stock > 0
                                    ? `${product.stock} items available`
                                    : "Out of stock"}
                            </span>

                        </div>

                        {/* Product Information */}
                        <div className="my-6 grid grid-cols-2 gap-4 border-y border-gray-200 py-6">

                            <div>
                                <p className="text-sm text-gray-500">
                                    Brand
                                </p>

                                <p className="mt-1 font-semibold capitalize text-gray-900">
                                    {product.brand || "NextShop"}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    SKU
                                </p>

                                <p className="mt-1 font-semibold text-gray-900">
                                    {product.sku || `PROD-${product.id}`}
                                </p>
                            </div>

                        </div>

                        {/* Actions */}
                        <div className="flex flex-col gap-3 sm:flex-row">

                            <button
                                type="button"
                                disabled={product.stock === 0}
                                className="
                                    flex-1
                                    rounded-lg
                                    bg-blue-600
                                    px-6
                                    py-3
                                    font-semibold
                                    text-white
                                    transition-colors
                                    hover:bg-blue-700
                                    disabled:cursor-not-allowed
                                    disabled:bg-gray-300
                                "
                            >
                                Add to Cart
                            </button>

                            <Link
                                href="/products"
                                className="
                                    flex-1
                                    rounded-lg
                                    border
                                    border-gray-300
                                    bg-white
                                    px-6
                                    py-3
                                    text-center
                                    font-semibold
                                    text-gray-700
                                    transition-colors
                                    hover:bg-gray-100
                                    hover:text-gray-900
                                "
                            >
                                Back to Products
                            </Link>

                        </div>

                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="mx-auto mt-8 grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-3">

                <div className="rounded-xl border border-gray-200 bg-white p-5">
                    <h3 className="font-semibold text-gray-900">
                        🚚 Free Shipping
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                        Free delivery on eligible orders.
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5">
                    <h3 className="font-semibold text-gray-900">
                        🔒 Secure Payment
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                        Your payment information is protected.
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5">
                    <h3 className="font-semibold text-gray-900">
                        🔄 Easy Returns
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                        Simple and hassle-free returns.
                    </p>
                </div>

            </section>

        </main>
    );
}
