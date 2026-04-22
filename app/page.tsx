import Chat from "./components/chat/Chat";

export default function Page() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col">
      <header className="w-full border-b border-gray-100 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex flex-col">
            <h1 className="text-lg font-semibold text-[var(--color-text)]">
              Chat Websocket - Sertão Comp
            </h1>
            <span className="text-xs text-[var(--color-text-light)]">
              Minicurso - IV Sertão Comp - 2026
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-6">
        <div className="w-full max-w-3xl h-[85vh]">
          <Chat />
        </div>
      </main>
    </div>
  );
}