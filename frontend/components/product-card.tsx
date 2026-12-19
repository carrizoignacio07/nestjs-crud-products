"use client";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { deleteProduct } from "@/app/products/product-api";
import { Product } from "@/types";

type Props = {
  product: Product;
  className?: string;
};

export function ProductCard({ product }: Props) {
  const router = useRouter();

  async function handleRemoveProduct(id: string) {
    await deleteProduct(id);
    router.refresh();
  }

  return (
    <Card
      onClick={() => {
        router.push(`/products/${product.id}`);
      }}
      className="cursor-pointer"
    >
      <CardHeader>
        <CardTitle className="flex justify-between">
          {product.name}
          <span className="text-sm font-bold text-gray-500">
            ${product.price}
          </span>
        </CardTitle>
      </CardHeader>
      <Image
        src={product.image || ""}
        alt=""
        width="350"
        height="350"
        loading="eager"
        className="w-[1/3vw] h-[50vh] object-fill"
      />
      <CardContent>
        <p>{product.description}</p>
      </CardContent>
      <CardFooter className="flex justify-between gap-3">
        <Button
          className="mt-5"
          onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
            e.stopPropagation();
            router.push(`/products/${product.id}/edit`);
          }}
        >
          Edit
        </Button>
        <Button
          className="mt-5"
          variant="destructive"
          onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
            e.stopPropagation();
            handleRemoveProduct(String(product.id));
          }}
        >
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
}
