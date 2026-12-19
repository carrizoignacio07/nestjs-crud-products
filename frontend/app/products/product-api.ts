import type { newProduct } from "@/types";

export const URL = process.env.BACKEND_URL;

export async function getProducts() {
  const data = await fetch(`${URL}/api/products`, {
    cache: "no-store",
  });
  return await data.json();
}

export async function getProduct(id: string) {
  const data = await fetch(`${URL}/api/products/${id}`, {
    cache: "no-store",
  });
  return await data.json();
}

export async function createProduct(productData: newProduct) {
  const res = await fetch(`${URL}/api/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(productData),
  });
  const data = await res.json();
  console.log(data);
}

export async function deleteProduct(id: string) {
  const res = await fetch(`${URL}/api/products/${id}`, {
    method: "DELETE",
  });
  return await res.json();
}

export async function updateProduct(id: string, productData: newProduct) {
  console.log(id);
  console.log("URL:" + URL);

  const res = await fetch(`${URL}/api/products/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(productData),
    cache: "no-store",
  });
  return await res.json();
}
