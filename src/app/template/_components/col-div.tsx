import type { ReactNode } from "react";

type ColDivProps = {
  children: ReactNode;
  gap: number;
};

export function ColDiv({ children, gap }: ColDivProps) {
  return (
    <div className="flex h-fit w-full flex-col rounded-[15px] bg-(--main-surface) p-0.75" style={{ gap }}>
      {children}
    </div>
  );
}
