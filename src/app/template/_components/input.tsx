"use client";

import { X, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";

type InputProps = {
  icon?: LucideIcon;
  placeholderKey: string;
  nested?: boolean;
};

export function Input({ icon: Icon, placeholderKey, nested = false }: InputProps) {
  const t = useTranslations();
  const placeholder = t(placeholderKey);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function clearInput() {
    setValue("");
    inputRef.current?.focus();
  }

  return (
    <div data-nested={nested || undefined} className={`flex h-10.5 min-w-13 w-full items-center gap-2.25 box-border rounded-[12px] border border-transparent bg-(--main-surface) px-3.75 data-[nested=true]:hover:bg-(--sub-surface) focus-within:inset-ring-1 focus-within:inset-ring-(--main-accent)`}>
      {Icon && <Icon aria-hidden="true" width={22} height={22} stroke="var(--sub-text)" strokeWidth={2} />}
      <input
        ref={inputRef}
        aria-label={placeholder}
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className="min-w-0 flex-1 font-semibold text-(--main-text) outline-none placeholder:text-(--sub-text)"
      />
      {value !== "" && (
        <button type="button" aria-label={t("Template.clearInput")} className="rounded-[9px] bg-(--sub-text) p-0.75 outline-none hover:bg-(--main-accent) focus-visible:inset-ring-1 focus-visible:inset-ring-(--main-accent)" onClick={clearInput}>
          <X aria-hidden="true" width={12} height={12} stroke="var(--main-surface)" strokeWidth={2} />
        </button>
      )}
    </div>
  );
}
