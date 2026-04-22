"use client";

import { useState, useRef, useEffect } from "react";
import { Message } from "./Message";
import { ChatInput } from "./ChatInput";

export default function Chat() {
  const [messages, setMessages] = useState([
    { text: "Olá! Como posso te ajudar?", isUser: false, date: Date.now() },
  ]);

  const bottomRef = useRef<any>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function handleSend(text: string) {
    setMessages((prev) => [...prev, { text, isUser: true, date: Date.now() }]);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          text: "Resposta automática simples.",
          isUser: false,
          date: Date.now(),
        },
      ]);
    }, 800);
  }

  return (
    <div className="h-screen bg-[var(--color-bg)] p-4 md:p-6">
      <div className="mx-auto w-full max-w-3xl h-full flex flex-col bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 bg-white">
          <h1 className="text-base font-semibold text-[var(--color-text)]">
            Chat
          </h1>
          <p className="text-xs text-[var(--color-text-light)]">
            Converse em tempo real
          </p>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-4 bg-gray-50">
          {messages.map((msg, i) => (
            <Message
              key={i}
              message={msg.text}
              isUser={msg.isUser}
              date={msg.date}
            />
          ))}
          <div ref={bottomRef} />
        </div>

        <ChatInput onSend={handleSend} />
      </div>
    </div>
  );
}
