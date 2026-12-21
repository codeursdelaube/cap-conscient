"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Heart, Home, Layers, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { label: "Accueil", href: "/", icon: Home },
  { label: "Actions", href: "/actions", icon: Layers },
  { label: "Agenda", href: "/agenda", icon: CalendarDays },
  { label: "Adhérer", href: "/adhesion", icon: UserPlus, highlight: true },
  { label: "Don", href: "/faire-un-don", icon: Heart },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigation rapide mobile"
      className="fixed inset-x-0 bottom-0 z-40 px-2.5 pb-2.5 md:hidden"
    >
      <ul className="grid grid-cols-5 items-center gap-1 rounded-2xl border border-gold/25 bg-forest/95 px-1.5 py-2 shadow-[0_12px_40px_-10px_rgba(6,36,26,0.75)] backdrop-blur-xl">
        {items.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;

          if (item.highlight) {
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-gold py-1.5 text-[10px] font-bold text-forest shadow-sm transition-colors hover:bg-gold-light"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          }

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition-colors",
                  active
                    ? "bg-cream/15 text-gold-light"
                    : "text-cream/80 hover:text-cream"
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
