import type { ComponentType, ReactNode } from "react";

/** Icon, title and text without a box. The section background does the grouping. */
export function Feature({
  icon: Icon,
  title,
  children,
  onDark = false,
}: {
  icon?: ComponentType<{ className?: string }>;
  title: string;
  children: ReactNode;
  onDark?: boolean;
}) {
  return (
    <div className={`border-t pt-7 ${onDark ? "border-white/20" : "border-foreground/15"}`}>
      {Icon && <Icon className={`mb-5 h-7 w-7 ${onDark ? "text-silver" : "text-primary"}`} />}
      <h3 className={`text-xl font-semibold tracking-tight ${onDark ? "text-white" : "text-foreground"}`}>{title}</h3>
      <p className={`mt-3 text-base leading-relaxed ${onDark ? "text-silver" : "text-muted-foreground"}`}>{children}</p>
    </div>
  );
}
