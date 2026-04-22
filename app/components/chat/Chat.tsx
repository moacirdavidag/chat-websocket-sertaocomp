"use client";

import { useState, useRef, useEffect } from "react";
import { Message } from "./Message";
import { ChatInput } from "./ChatInput";
import { socket } from "../../lib/socket";

type MessageType = {
  text: string;
  senderId: string;
  date: Date | string;
};

export default function Chat({username}) {
  const [messages, setMessages] = useState<any[]>([]);
  const bottomRef = useRef<any>(null);

  useEffect(() => {
    socket.on("receive_message", (message: MessageType) => {
      setMessages((prev) => [
        ...prev,
        {
          text: message.text,
          username,
          isUser: message.senderId === socket.id,
          date: message.date,
        },
      ]);
    });

    return () => {
      socket.off("receive_message");
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function handleSend(text: string) {
    const message: MessageType = {
      text,
      senderId: socket.id,
      username,
      date: new Date(),
    };

    socket.emit("send_message", message);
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
              userName={msg.username}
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
