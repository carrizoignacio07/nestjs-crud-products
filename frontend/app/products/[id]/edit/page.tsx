import { Suspense } from "react";
import { getProduct } from "../../product-api";
import { ProductForm } from "../../new/product-form";

interface Props {
  params: Promise<{ id: string }>;
}

async function EditProductContent({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);
  return <ProductForm product={product} />;
}

export default function EditProductPage({ params }: Props) {
  return (
    <section className="w-[35vw]">
      <Suspense fallback={<p>Loading product...</p>}>
        <EditProductContent params={params} />
      </Suspense>
    </section>
  );
}
