"use client";

import type { LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

type TemplateNavigationProps = {
  items: readonly { href: string; labelKey: string; icon?: LucideIcon }[];
  defaultHref: string;
};

export function TemplateNavigation({ items, defaultHref }: TemplateNavigationProps) {
  const t = useTranslations();
  const [activeHref, setActiveHref] = useState(defaultHref);

  return (
    <nav
      aria-label={t("Demo.navigation")}
      className="mx-auto flex w-fit max-w-full overflow-x-auto rounded-full bg-(--main-surface) p-0.75"
    >
      {items.map(({ href, labelKey, icon: Icon }) => {
        const active = href === activeHref;

        return (
          <button
            key={href}
            type="button"
            onClick={() => setActiveHref(href)}
            aria-label={t(labelKey)}
            aria-pressed={active}
            className={`flex h-10.5 w-13.5 shrink-0 items-center justify-center rounded-full outline-none focus-visible:inset-ring-1 focus-visible:inset-ring-(--main-accent) ${active ? "bg-(--sub-accent) text-(--main-accent)" : "text-(--sub-text) hover:bg-(--sub-surface)"}`}
          >
            {Icon ? <Icon aria-hidden="true" size={27} strokeWidth={2} /> : <span className="truncate text-xs">{t(labelKey)}</span>}
          </button>
        );
      })}
    </nav>
  );
}
