export default function ContactPage() {
  async function handleSubmit(formData: FormData) {
    'use server'; // Директива, делающая функцию серверной

    const name = formData.get('name');
    const message = formData.get('message');

    // Здесь можно сохранить данные в БД или отправить Email
    console.log(`Получено сообщение от ${name}: ${message}`);

    // Имитация задержки
    await new Promise((res) => setTimeout(res, 1000));
  }

  return (
    <div className="max-w-md mx-auto py-12">
      <h1 className="text-3xl font-bold mb-6">Связаться с нами</h1>
      
      <form action={handleSubmit} className="space-y-4 bg-white p-6 border rounded-xl shadow-sm">
        <div>
          <label className="block text-sm font-medium mb-1">Ваше имя</label>
          <input 
            name="name" 
            type="text" 
            required 
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Иван"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Сообщение</label>
          <textarea 
            name="message" 
            required 
            rows={4}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Ваш вопрос..."
          ></textarea>
        </div>

        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Отправить
        </button>
      </form>
    </div>
  );
}
