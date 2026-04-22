"use client";

import { useState } from "react";
import Chat from "./components/chat/Chat";

function formUsername(username, setUsername, setHasUserName) {
  return (
    <div className="h-screen bg-[var(--color-bg)] flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
        <h2 className="text-lg font-semibold mb-4 text-[var(--color-text)]">
          <input type="text" placeholder="Digite seu nome..." value={username} onChange={(e) => setUsername(e.target.value)} className="border border-gray-300 rounded px-3 py-2 w-full" />
        </h2>
        <button onClick={() => setHasUserName(true)} className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-300" disabled={!username.trim()}>Entrar</button>
      </div>
    </div>
  )
}

export default function Page() {
  const [userName, setUserName] = useState("");
  const [hasUserName, setHasUserName] = useState(false);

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
          {!hasUserName ? formUsername(userName, setUserName, setHasUserName) : <Chat username={userName} />}
        </div>
      </main>
    </div>
  );
}