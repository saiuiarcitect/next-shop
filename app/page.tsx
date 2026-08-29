import Link from "next/link";
import Hero from "./components/Hero";
import ProductsCategories from "@/app/components/ProductsCategories";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
      <Hero btns={true}  page={'home'} />
      <ProductsCategories />
    </div>
  );
}
