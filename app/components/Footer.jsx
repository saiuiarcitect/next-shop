export default function Footer() {
    return <>
        <footer className="mt-20 border-t border-gray-200 bg-gray-950 text-gray-300"> {/* Main Footer */}
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4"> {/* Brand */} <div>
                <h2 className="text-2xl font-bold text-white"> NextShop-STH </h2>
                <p className="mt-4 max-w-sm text-sm leading-6 text-gray-400"> Discover quality products at great prices. Shop smarter, faster and easier with NextShop. </p>
                {/* Social Icons */}
                <div className="mt-6 flex gap-3">
                    <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 text-sm transition hover:bg-blue-600 hover:text-white" > f </a>
                    <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 text-sm transition hover:bg-blue-600 hover:text-white" > X </a>
                    <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 text-sm transition hover:bg-blue-600 hover:text-white" > in </a>
                    <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 text-sm transition hover:bg-blue-600 hover:text-white" > ◎ </a>
                </div>
            </div>
                {/* Shop */}
                <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-white"> Shop </h3>
                    <ul className="mt-5 space-y-3 text-sm">
                        <li> <a href="/products" className="transition hover:text-white" > All Products </a> </li>
                        <li> <a href="#" className="transition hover:text-white" > Electronics </a> </li>
                        <li> <a href="#" className="transition hover:text-white" > Fashion </a> </li>
                        <li> <a href="#" className="transition hover:text-white" > Home & Kitchen </a> </li>
                    </ul>
                </div> {/* Customer Service */}
                <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-white"> Customer Service </h3>
                    <ul className="mt-5 space-y-3 text-sm">
                        <li> <a href="#" className="transition hover:text-white" > Contact Us </a> </li> <li> <a href="#" className="transition hover:text-white" > Shipping Information </a> </li>
                        <li> <a href="#" className="transition hover:text-white" > Returns & Refunds </a> </li>
                        <li> <a href="#" className="transition hover:text-white" > FAQs </a> </li>
                    </ul>
                </div> {/* Newsletter */}
                <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-white"> Stay Connected </h3>
                    <p className="mt-4 text-sm leading-6 text-gray-400"> Subscribe to receive updates about new products and special offers. </p>
                    <div className="mt-5 flex">
                        <input type="email" placeholder="Your email" className="min-w-0 flex-1 rounded-l-lg border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white outline-none placeholder:text-gray-500 focus:border-blue-500" />
                        <button type="button" className="rounded-r-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700" > Subscribe </button>
                    </div>
                </div>
            </div> {/* Bottom Footer */}
            <div className="border-t border-gray-800">
                <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
                    <p> © 2026 NextShop. All rights reserved. </p>
                    <div className="flex gap-6">
                        <a href="#" className="transition hover:text-gray-300" > Privacy Policy </a> <a href="#" className="transition hover:text-gray-300" > Terms & Conditions </a>
                    </div>
                </div>
            </div>
        </footer>
    </>
}