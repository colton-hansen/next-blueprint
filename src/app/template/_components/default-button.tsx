import type { LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";

type DefaultButtonProps = {
  icon?: LucideIcon;
  labelKey: string;
  nested?: boolean;
  buttonType: 0 | 1 | 2;
};

const accentClasses = {
  1: "bg-(--sub-accent) text-(--main-accent)",
  2: "bg-(--main-accent) text-(--main-surface)",
};

export function DefaultButton({
  icon: Icon,
  labelKey,
  nested = false,
  buttonType,
}: DefaultButtonProps) {
  const t = useTranslations();
  const defaultSurface = nested ? "bg-(--sub-surface)" : "bg-(--main-surface)";
  const colorClasses =
    buttonType === 0 ? defaultSurface + " text-(--sub-text)" : accentClasses[buttonType];

  return (
    <button
      type="button"
      aria-label={t(labelKey)}
      className={`box-border flex h-10.5 w-13 shrink-0 items-center justify-center rounded-[12px] border border-transparent outline-none focus-visible:inset-ring-1 focus-visible:inset-ring-(--main-accent) ${colorClasses}`}
    >
      {Icon && <Icon aria-hidden="true" width={22} height={22} strokeWidth={2} />}
    </button>
  );
}
