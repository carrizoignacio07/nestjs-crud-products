import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { getProduct } from "../product-api.server";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import Image from "next/image";
import { Suspense } from "react";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

async function ProductContent({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <Card className="p-5 flex flex-row justify-center gap-7">
      <CardContent className="flex-1">
        <Image
          width={500}
          height={500}
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </CardContent>

      <CardContent className="flex flex-col justify-start content-center w-[25vw] flex-2">
        <CardTitle className="flex-1 text-center font-bold text-3xl">
          {product.name}
        </CardTitle>

        <p className="text-left text-[1rem] font-semibold flex-2">
          {product.description}
        </p>

        <h3 className="text-3xl">${product.price}</h3>

        <Link className={buttonVariants()} href="/">
          Go back
        </Link>
      </CardContent>
    </Card>
  );
}

export default function ProductDetailPage({ params }: Props) {
  return (
    <Suspense
      fallback={<p className="text-center text-3xl font-bold">Loading...</p>}
    >
      <ProductContent params={params} />
    </Suspense>
  );
}
