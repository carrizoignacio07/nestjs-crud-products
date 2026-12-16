import { Suspense } from "react";
import { getProducts } from "./product-api.server";
import { ProductCard } from "@/components/product-card";
import { Product } from "@/types";

async function ProductsList() {
  const products = await getProducts();

  return (
    <section className="px-5 grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
      {products.map((product: Product) => (
        <ProductCard
          product={product}
          key={product.id}
          className="cursor-pointer"
        />
      ))}
    </section>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <p className="text-center text-3xl font-bold">Loading products...</p>
      }
    >
      <ProductsList />
    </Suspense>
  );
}
