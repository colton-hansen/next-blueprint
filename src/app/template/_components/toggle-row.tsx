"use client";

import type { LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";

type ToggleRowProps = {
  icon?: LucideIcon;
  placeholderKey: string;
  nested?: boolean;
};

export function ToggleRow({ icon: Icon, placeholderKey, nested = false }: ToggleRowProps) {
  const t = useTranslations();

  return (
    <label data-nested={nested || undefined} className={`relative flex min-h-10.5 w-full items-center gap-2.25 rounded-[12px] bg-(--main-surface) px-3.75 data-[nested=true]:hover:bg-(--sub-surface) has-focus-visible:inset-ring-1 has-focus-visible:inset-ring-(--main-accent)`}>
      {Icon && <Icon aria-hidden="true" size={22} strokeWidth={2} className="shrink-0 text-(--sub-text)" />}
      <span className="min-w-0 flex-1 font-semibold text-(--sub-text)">{t(placeholderKey)}</span>
      <input type="checkbox" role="switch" className="peer sr-only" />
      <span
        aria-hidden="true"
        className="relative h-4.5 w-7.5 shrink-0 rounded-full bg-(--sub-text) after:absolute after:top-0.5 after:left-0.5 after:size-3.5 after:rounded-full after:bg-(--main-surface) motion-safe:after:transition-transform motion-safe:after:duration-150 peer-checked:bg-(--main-accent) peer-checked:after:translate-x-3"
      />
    </label>
  );
}
