"use client";

import { Square, SquareCheckBig } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ColDiv } from "./col-div";

type CheckboxListProps = {
  title?: string;
  items: readonly { title: string; defaultChecked?: boolean }[];
};

export function CheckboxList({ items, title }: CheckboxListProps) {
  const t = useTranslations();
  const [checked, setChecked] = useState(
    () => new Set(items.filter((item) => item.defaultChecked).map((item) => item.title)),
  );

  function setItemChecked(itemTitle: string, isChecked: boolean) {
    setChecked((previous) => {
      const next = new Set(previous);
      if (isChecked) next.add(itemTitle);
      else next.delete(itemTitle);
      return next;
    });
  }

  return (
    <fieldset className="min-w-0 w-full">
      {title && <legend className="mb-1.5 text-[18px] font-semibold text-(--main-text)">{t(title)}</legend>}
      <ColDiv gap={0}>
        {items.map(({ title: itemTitle }, index) => {
          const selected = checked.has(itemTitle);
          const joinsPrevious = selected && checked.has(items[index - 1]?.title);
          const joinsNext = selected && checked.has(items[index + 1]?.title);
          const Icon = selected ? SquareCheckBig : Square;

          return (
            <label
              key={itemTitle}
              className={`relative flex min-h-9 cursor-pointer items-center gap-2.25 px-3 font-semibold hover:bg-(--sub-surface) has-focus-visible:inset-ring-1 has-focus-visible:inset-ring-(--main-accent) ${selected ? "bg-(--sub-surface) text-(--main-accent)" : "text-(--sub-text)"} ${joinsPrevious ? "" : "rounded-t-[12px]"} ${joinsNext ? "" : "rounded-b-[12px]"}`}
            >
              <input
                type="checkbox"
                checked={selected}
                onChange={(event) => setItemChecked(itemTitle, event.target.checked)}
                className="sr-only"
              />
              <Icon aria-hidden="true" size={22} strokeWidth={2} className="shrink-0" />
              <span className="min-w-0">{t(itemTitle)}</span>
            </label>
          );
        })}
      </ColDiv>
    </fieldset>
  );
}
