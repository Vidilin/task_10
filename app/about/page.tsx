export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-6">
        Домашнее задание: Минимальное SSR‑приложение на Next.js
      </h1>
      
      <div className="prose prose-slate lg:prose-xl">     
        <div className="bg-slate-50 border-l-4 border-blue-600 p-6 my-8 rounded-r-lg">
          <h2 className="text-xl font-bold mb-2">Цель и результат домашнего задания</h2>
          <p className="text-slate-700">
            Освоить серверный рендеринг и базовые режимы рендеринга Next.js (SSR/SSG): собрать минимальное приложение с несколькими страницами и серверной загрузкой данных.
          </p>
        </div>

        <h3 className="text-2xl font-bold mb-4">Задачи:</h3>
        <ul className="list-disc list-inside space-y-2 text-slate-600">
          <li>Инициализировать проект на Next.js.</li>
          <li>Реализовать 2–3 страницы и маршруты, на одной из страниц выполнить серверную загрузку данных.</li>
          <li>Задеплоить приложение (Vercel/Netlify) и приложить ссылку в README/PR.</li>
        </ul>
      </div>
    </div>
  );
}
