export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-ink p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-white">
            BIQSOLO <span className="text-gold">HealthDesk</span>
          </h1>
          <p className="text-gray-400 text-sm mt-1">Healthcare facility management</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-xl">{children}</div>
      </div>
    </main>
  );
}
