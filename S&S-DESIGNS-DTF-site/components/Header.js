import Link from 'next/link';

export default function Header(){
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <img src="/logo.png" alt="S&S DESIGNS" className="h-8 w-8 rounded" />
          S&S DESIGNS
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link className="hover:underline" href="/#pricing">Pricing</Link>
          <Link className="hover:underline" href="/#faq">FAQ</Link>
          <Link className="hover:underline" href="/builder">Gang Sheet Builder</Link>
          <Link className="hover:underline" href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  )
}
