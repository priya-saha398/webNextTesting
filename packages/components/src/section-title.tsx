import { cn } from "@repo/lib/cn";

type SectionTitleProps = {
  title: string;
  description: string;
  className?: string;
};

export function SectionTitle({ title, description, className }: SectionTitleProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      <p className="text-sm text-muted-foreground sm:text-base">{description}</p>
    </div>
  );
}

