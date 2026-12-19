"use client";

import type { LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

type SegmentedSelectProps = {
  items: readonly { title: string; icon?: LucideIcon }[];
  title: string;
};

export function SegmentedSelect({ items, title }: SegmentedSelectProps) {
  const t = useTranslations();
  const [selectedTitle, setSelectedTitle] = useState(items[0]?.title);

  return (
    <fieldset
      aria-label={t(title)}
      className="flex min-w-0 w-full rounded-full bg-(--main-surface) p-0.75 text-xs font-medium"
    >
      {items.map(({ title: itemTitle, icon: Icon }) => (
        <button
          key={itemTitle}
          type="button"
          aria-pressed={selectedTitle === itemTitle}
          onClick={() => setSelectedTitle(itemTitle)}
          className="relative flex min-h-8 min-w-0 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2 outline-none text-(--sub-text) aria-[pressed=false]:hover:bg-(--sub-surface) aria-pressed:bg-(--sub-accent) aria-pressed:text-(--main-accent) focus-visible:inset-ring-1 focus-visible:inset-ring-(--main-accent)"
        >
          {Icon && <Icon aria-hidden="true" size={15} strokeWidth={1.5} className="shrink-0" />}
          <span className="truncate">{t(itemTitle)}</span>
        </button>
      ))}
    </fieldset>
  );
}
