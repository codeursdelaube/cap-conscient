import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** "light" = fond clair, "dark" = fond sombre */
  tone?: "light" | "dark";
  align?: "left" | "center";
  id?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "center",
  id,
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <p className={cn("eyebrow mb-4", dark && "eyebrow-dark", align === "center" && "justify-center")}>
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "font-serif text-[2.25rem] leading-[1.1] md:text-5xl",
          dark ? "text-cream" : "text-forest"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base md:text-lg leading-relaxed",
            dark ? "text-cream-muted" : "text-terre-light"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
