import "server-only";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:3000";

async function fetchBackend(path: string) {
  const response = await fetch(new URL(path, BACKEND_URL), {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      `Backend request failed (${response.status}): ${await response.text()}`,
    );
  }

  return response.json();
}

export async function getProducts() {
  return fetchBackend("/api/products");
}

export async function getProduct(id: string) {
  return fetchBackend(`/api/products/${encodeURIComponent(id)}`);
}
