import { Inbox } from "lucide-react";
import type { ReactNode } from "react";

/** Shown in place of a list that has nothing in it. Pass a button or link as `children`. */
export function EmptyState({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-sm border border-dashed border-foreground/25 bg-card px-6 py-14 text-center">
      <Inbox className="h-9 w-9 text-primary" strokeWidth={1.5} aria-hidden />
      <h2 className="mt-5 text-xl font-semibold tracking-tight text-foreground">{title}</h2>
      <p className="mt-2 max-w-md text-base leading-relaxed text-muted-foreground">{text}</p>
      {children && <div className="mt-7">{children}</div>}
    </div>
  );
}
