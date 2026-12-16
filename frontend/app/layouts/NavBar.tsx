import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="p-4 flex items-center justify-between gap-5">
      <Link href="/products">Products</Link>
      <Link href="/about">About</Link>
      <Link href="/contact">Contact</Link>
      <Link href="/products/new" className={buttonVariants()}>
        Create Product
      </Link>
    </nav>
  );
}
