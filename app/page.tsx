import Link from "next/link";

export default async function Home() {
  // Запрос данных
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    // Настройка кэширования:
    // next: { revalidate: 3600 } - обновлять данные раз в час (ISR)
    cache: 'no-store' //аналог SSR / getServerSideProps
  });

  if (!response.ok) {
    throw new Error('Ошибка при загрузке данных');
  }

  const posts: Post[] = await response.json();

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-4xl font-extrabold mb-8 text-slate-900">
        Свежее
      </h1>

      <div className="grid gap-6">
        {posts.map((post) => (
          <article
            key={post.id}
            className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow"
          >
            <h2 className="text-2xl font-semibold text-blue-600 mb-2 capitalize">
              <Link href={`/post/${post.id}`} className="hover:underline">
                {post.title}
              </Link>
            </h2>
            <p className="text-slate-600 leading-relaxed">
              {post.body}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
