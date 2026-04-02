import Link from 'next/link';

// Next.js автоматически передает params в компонент динамической страницы
export default async function PostPage({ params }: { params: { id: string } }) {
  // Получаем id из URL
  const { id } = await params;

  // Запрашиваем данные конкретного поста
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    cache: 'no-store' // аналог SSR / getServerSideProps
  });

  if (!response.ok) {
    return <div className="text-center py-20">Пост не найден (404)</div>;
  }

  const post: Post = await response.json();

  return (
    <article className="max-w-2xl mx-auto py-12">
      <Link href="/" className="text-blue-600 mb-8 inline-block hover:underline">Назад к списку</Link>
      {/* <button 
        onClick={() => window.history.back()}
        className="text-blue-600 mb-8 inline-block hover:underline"
      >
        ← Назад к списку
      </button> */}
      
      <h1 className="text-4xl font-bold mb-4 capitalize">{post.title}</h1>
      <div className="h-1 w-20 bg-blue-600 mb-6"></div>
      <p className="text-lg text-gray-700 leading-relaxed">
        {post.body}
      </p>
    </article>
  );
}