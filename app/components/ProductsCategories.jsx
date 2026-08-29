import ProductCarousel from "@/app/common/ProductCarousel"

export default async function ProductsCategories() {
    const samartPhonesCategory = await fetch("https://dummyjson.com/products/category/smartphones");
    const smartPhones= await samartPhonesCategory.json();

    const mobileAccessoriesCategory = await fetch("https://dummyjson.com/products/category/mobile-accessories");
    const mobileAccessories = await mobileAccessoriesCategory.json();

    const mensWatchesCategory = await fetch("https://dummyjson.com/products/category/mens-watches");
    const mensWatches = await mensWatchesCategory.json();

    return (
        <div className="grid">
            <ProductCarousel title="Smart Phones" products={smartPhones.products}/>
            <ProductCarousel title="Mobile Accessories" products={mobileAccessories.products}/>
            <ProductCarousel title="Watches" products={mensWatches.products}/>
        </div>
    )
}