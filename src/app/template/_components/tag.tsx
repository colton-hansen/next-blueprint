import type { LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";

type TagProps = {
  icon?: LucideIcon;
  text: string;
  type: 0 | 1 | 2;
};

const tagStyles = {
  0: "bg-(--main-surface) text-(--sub-text)",
  1: "bg-(--sub-accent) text-(--main-accent)",
  2: "bg-(--main-accent) text-(--page-surface)",
};

export function Tag({ icon: Icon, text, type }: TagProps) {
  const t = useTranslations();
  const label = t.has(text) ? t(text) : text;

  return (
    <button
      type="button"
      className={`inline-flex h-8 shrink-0 items-center gap-2.25 rounded-[9px] px-3.75 text-xs font-medium outline-none focus-visible:inset-ring-1 focus-visible:inset-ring-(--main-accent) ${tagStyles[type]}`}
    >
      {Icon && <Icon aria-hidden="true" size={18} strokeWidth={2} />}
      <span>{label}</span>
    </button>
  );
}
