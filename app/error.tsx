'use client';

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="text-center p-10 bg-red-50 rounded-lg">
      <h2 className="text-red-600 font-bold mb-4">Упс! Что-то пошло не так при загрузке.</h2>
      <button 
        onClick={() => reset()} 
        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
      >
        Попробовать снова
      </button>
    </div>
  );
}