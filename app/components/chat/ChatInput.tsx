"use client";

import { useState } from "react";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";

export function ChatInput({ onSend }: any) {
  const [text, setText] = useState("");

  function handleSend() {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  }

  function handleKeyDown(e: any) {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="sticky bottom-0 w-full bg-white border-t border-gray-100 px-4 py-3">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-2xl px-2 py-2">
          <div className="flex-1">
            <Input
              value={text}
              onChange={(e: any) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Digite sua mensagem..."
            />
          </div>

          <Button
            onClick={handleSend}
            disabled={!text.trim()}
            size="md"
          >
            Enviar
          </Button>
        </div>
      </div>
    </div>
  );
}