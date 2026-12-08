"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

import { navigation } from "./navigation-items"
import { TeckelIcon } from "./teckel-icon"

export function DesktopNav() {
    const pathname = usePathname()

    return (
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Navigation principale">
            {navigation.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-medium transition-shadow hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                        item.color,
                        pathname === item.href && "ring-1 ring-current",
                    )}
                    aria-current={pathname === item.href ? "page" : undefined}
                >
                    <TeckelIcon className="h-3.5 w-5 shrink-0" />
                    {item.name}
                </Link>
            ))}
        </nav>
    )
}
