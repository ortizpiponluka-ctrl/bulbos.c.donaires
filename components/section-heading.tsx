import { cn } from "@/lib/utils";

export function SectionHeading({ eyebrow, title, text, align = "left", light = false }: { eyebrow: string; title: string; text?: string; align?: "left" | "center"; light?: boolean }) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", light && "text-cream")}>
      <p className={cn("mb-4 text-xs font-bold uppercase tracking-[.22em] text-wine", light && "text-[#e8cfa6]")}>{eyebrow}</p>
      <h2 className="font-display text-4xl font-semibold leading-[.98] sm:text-5xl lg:text-6xl">{title}</h2>
      {text && <p className={cn("mt-6 max-w-2xl text-base leading-7 text-ink/70 sm:text-lg", align === "center" && "mx-auto", light && "text-cream/75")}>{text}</p>}
    </div>
  );
}
