import type { newProduct } from "@/types";

const PRODUCTS_API = "/api/products";

async function parseResponse(response: Response) {
  if (!response.ok) {
    throw new Error(
      `API request failed (${response.status}): ${await response.text()}`,
    );
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export async function createProduct(productData: newProduct) {
  const response = await fetch(PRODUCTS_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(productData),
  });

  return parseResponse(response);
}

export async function deleteProduct(id: string) {
  const response = await fetch(
    `${PRODUCTS_API}/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
    },
  );

  return parseResponse(response);
}

export async function updateProduct(id: string, productData: newProduct) {
  const response = await fetch(
    `${PRODUCTS_API}/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(productData),
    },
  );

  return parseResponse(response);
}
