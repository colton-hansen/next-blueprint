"use client";

import { Check, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ColDiv } from "./col-div";

type SelectOption = {
  title: string;
  icon?: LucideIcon;
};

type CustomSelectProps = {
  items: readonly SelectOption[];
  title?: string;
};

export function CustomSelect({ items, title }: CustomSelectProps) {
  const t = useTranslations();
  const [selectedTitle, setSelectedTitle] = useState(items[0]?.title);

  return (
    <fieldset className="min-w-0 w-full">
      {title && <legend className="mb-1.5 text-[18px] font-semibold text-(--main-text)">{t(title)}</legend>}
      <ColDiv gap={0}>
        {items.map(({ title: itemTitle, icon: Icon }) => (
          <button
            key={itemTitle}
            type="button"
            aria-pressed={selectedTitle === itemTitle}
            onClick={() => setSelectedTitle(itemTitle)}
            className="relative flex min-h-9 cursor-pointer items-center gap-2.25 rounded-[12px] px-3 outline-none font-semibold text-(--sub-text) hover:bg-(--sub-surface) aria-pressed:bg-(--sub-surface) aria-pressed:text-(--main-accent) focus-visible:inset-ring-1 focus-visible:inset-ring-(--main-accent)"
          >
            {Icon && <Icon aria-hidden="true" size={22} strokeWidth={2} className="shrink-0" />}
            <span className="min-w-0 flex-1 text-left">{t(itemTitle)}</span>
            {selectedTitle === itemTitle && <Check aria-hidden="true" size={18} strokeWidth={2} className="shrink-0 text-(--main-accent)" />}
          </button>
        ))}
      </ColDiv>
    </fieldset>
  );
}
