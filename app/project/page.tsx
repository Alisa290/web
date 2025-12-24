export default function HomePage() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-pink-100 to-pink-200 flex flex-col items-center justify-center p-6">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-pink-700 mb-3 drop-shadow-sm">
          🌸 My Project
        </h1>
      </div>

      <div className="bg-white/90 backdrop-blur-md shadow-xl rounded-3xl p-8 w-full max-w-md border border-pink-200 hover:shadow-pink-300 transition-all duration-300">
        <h2 className="text-2xl font-semibold text-pink-700 mb-4 text-center">
          💧 Smart Water Bottle
        </h2>

        <ul className="list-disc list-inside space-y-2 text-pink-700">
          <li>มีเซนเซอร์วัดปริมาณน้ำที่เหลือ</li>
          <li>แจ้งเตือนผ่านแอปหรือไฟบนขวด</li>
          <li>ประเมินปริมาณน้ำที่ควรดื่มต่อวันตามน้ำหนักตัว</li>
        </ul>

        <div className="mt-6 text-center">
        </div>
      </div>
    </section>
  );
}
