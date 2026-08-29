import Hero from "../components/Hero";
import "../globals.css";
import ProductSearch from "@/app/components/ProductSearch";

export default async function ProductsPage() {
    const response = await fetch("https://dummyjson.com/products", {
        next: {
            revalidate: 60,
        },
    });
    const data = await response.json();

    return <>
        <Hero btns={false} page={'product'} />
        <div className="container mx-auto py-5">
            <ProductSearch products={data.products} />
        </div>
    </>
}