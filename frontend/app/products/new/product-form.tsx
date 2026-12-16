"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { createProduct, updateProduct } from "../product-api.client";
import { useRouter } from "next/navigation";
import type { Product, newProduct } from "@/types/index";

interface ProductFormProps {
  product?: Product;
}

interface ProductFormValues {
  name: string;
  description?: string;
  price: string;
  image?: string;
}

export function ProductForm({ product }: ProductFormProps) {
  const { register, handleSubmit } = useForm<ProductFormValues>({
    defaultValues: {
      name: product?.name ?? "",
      description: product?.description ?? "",
      price: product?.price.toString() ?? "",
      image: product?.image ?? "",
    },
  });

  const router = useRouter();
  const isEditing = Boolean(product);
  const onSubmit = handleSubmit(async (data) => {
    try {
      const payload: newProduct = {
        ...data,
        price: Number(data.price),
      };

      if (product) {
        await updateProduct(String(product.id), payload);
      } else {
        await createProduct(payload);
      }

      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Error saving product: " + error);
    }
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col justify-center gap-5">
      <Label>Product Name</Label>
      <Input {...register("name", { required: true })} />

      <Label>Description</Label>
      <Input {...register("description")} />

      <Label>Price</Label>
      <Input
        type="number"
        step="0.01"
        {...register("price", { required: true })}
      />

      <Label>Image</Label>
      <Input {...register("image")} />

      <Button type="submit">
        {isEditing ? "Update Product" : "Create Product"}
      </Button>
    </form>
  );
}
