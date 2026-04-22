import { formattedDate } from "@/app/utils/functions";
import { Avatar } from "../ui/Avatar";

export function Message({ message, isUser, date }: any) {
  return (
    <div
      className={`
        w-full flex
        ${isUser ? "justify-end pl-12" : "justify-start pr-12"}
      `}
    >
      <div
        className={`
          flex items-end gap-2
          max-w-[75%]
          ${isUser ? "flex-row-reverse" : ""}
        `}
      >
        <Avatar name={isUser ? "User" : "Bot"} size="sm" />

        <div className="flex flex-col gap-1">
          <div
            className={`
              px-8 py-3
              rounded-2xl
              text-sm
              leading-relaxed
              shadow-sm
              ${
                isUser
                  ? "bg-[var(--color-primary)] text-white rounded-br-md"
                  : "bg-white border border-gray-200 text-[var(--color-text)] rounded-bl-md"
              }
            `}
          >
            {message}
          </div>

          <span className="px-1 text-[11px] text-[var(--color-text-light)]">
            {formattedDate(date)}
          </span>
        </div>
      </div>
    </div>
  );
}
