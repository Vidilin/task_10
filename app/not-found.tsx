import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center p-10 bg-red-50 rounded-lg">
      <h2 className="text-red-600 font-bold mb-4">Ошибка 404 Страница не найдена!</h2>
      <Link href="/" className="text-blue-600 mb-8 inline-block hover:underline">Вернуться на главную</Link>
    </div>
  );
}