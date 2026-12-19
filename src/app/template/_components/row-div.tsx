import type { ReactNode } from "react";

export function RowDiv({ children }: { children: ReactNode }) {
  return <div className="flex h-fit w-full gap-2.25">{children}</div>;
}
