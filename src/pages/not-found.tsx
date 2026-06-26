export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-6xl font-bold text-[#10b981] font-mono">404</h1>
        <p className="text-slate-400 text-lg">Сторінку не знайдено</p>
        <a href="/" className="inline-block mt-4 text-[#10b981] hover:underline font-mono">← На головну</a>
      </div>
    </div>
  );
}
