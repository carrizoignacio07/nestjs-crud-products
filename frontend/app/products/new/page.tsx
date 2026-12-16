import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProductForm } from "./product-form";

export default function ProductsNewPage() {
  return (
    <Card className="w-[30vw]">
      <CardHeader className="text-center">
        <CardTitle>Create Product</CardTitle>
      </CardHeader>

      <CardContent>
        <ProductForm />
      </CardContent>
    </Card>
  );
}
