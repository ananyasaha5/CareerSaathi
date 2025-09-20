import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="w-full border-b bg-white/80 sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <img src="/assets/icons/bot.svg" alt="Career Saathi" className="h-8 w-8" />
          <span className="font-semibold text-lg">Career Saathi</span>
        </Link>
        <div className="flex items-center gap-4">
          <a href="#features" className="text-sm text-gray-600">Features</a>
          <a href="#pricing" className="text-sm text-gray-600">Pricing</a>
        </div>
      </div>
    </nav>
  );
}
