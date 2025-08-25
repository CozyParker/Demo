import Link from 'next/link';
import Logo from './Logo';

export default function Navbar() {
  return (
    <header className="border-b border-neutral-800">
      <nav className="mx-auto flex max-w-5xl items-center justify-between p-4">
        <Link href="/" aria-label="Roognis home">
          <Logo />
        </Link>
        <div className="flex space-x-4 text-sm">
          <Link href="/about" className="hover:underline">
            About
          </Link>
          <Link href="/why" className="hover:underline">
            Why
          </Link>
          <Link href="/customers" className="hover:underline">
            Customers
          </Link>
          <Link href="/wishlist" className="hover:underline">
            Wishlist
          </Link>
        </div>
      </nav>
    </header>
  );
}
