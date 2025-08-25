import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-neutral-800">
      <div className="mx-auto flex max-w-5xl flex-col justify-between p-4 text-sm text-neutral-400 md:flex-row">
        <p>&copy; {new Date().getFullYear()} Roognis.</p>
        <div className="mt-2 flex space-x-4 md:mt-0">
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
          <a href="#" aria-label="LinkedIn" className="hover:underline">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
