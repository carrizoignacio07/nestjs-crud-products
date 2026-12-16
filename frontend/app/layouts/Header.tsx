import Link from "next/link";
import NavBar from "./NavBar";

export default function Header() {
  return (
    <header className="py-2 px-5 flex items-center justify-between">
      <Link href="/">
        <h1 className="text-2xl font-bold">CRUD Products</h1>
      </Link>
      <NavBar></NavBar>
    </header>
  );
}
