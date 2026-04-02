import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between p-6 bg-white shadow-sm">
      <div className="text-xl font-bold">Kipabu</div>
      <div className="space-x-6">
        <Link href="/" className="hover:text-blue-600 transition">Главная</Link>
        <Link href="/about" className="hover:text-blue-600 transition">О нас</Link>
        <Link href="/contact" className="hover:text-blue-600 transition">Контакты</Link>
      </div>
    </nav>
  );
}