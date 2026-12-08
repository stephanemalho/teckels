"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { cn } from "@/lib/utils"

import { navigation } from "./navigation-items"
import { TeckelIcon } from "./teckel-icon"

export function MobileNav() {
    const [isOpen, setIsOpen] = useState(false)
    const pathname = usePathname()

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="flex lg:hidden">
                <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Ouvrir le menu de navigation"
                    aria-expanded={isOpen}
                    className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
                >
                    <Menu className="h-6 w-6" />
                </Button>
            </SheetTrigger>
            <SheetContent side="right">
                <div className="sr-only">
                    <SheetTitle>Menu de navigation</SheetTitle>
                    <SheetDescription>Liens principaux du site</SheetDescription>
                </div>
                <nav className="flex flex-col gap-2 mt-8 p-4" aria-label="Navigation mobile">
                    {navigation.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                            className={cn(
                                "inline-flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-shadow hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                                item.color,
                                pathname === item.href && "ring-1 ring-current",
                            )}
                            aria-current={pathname === item.href ? "page" : undefined}
                        >
                            <span className="inline-flex h-7 w-9 shrink-0 items-center justify-center rounded-full bg-background/80">
                                <TeckelIcon className="h-5 w-7" />
                            </span>
                            {item.name}
                        </Link>
                    ))}
                </nav>
            </SheetContent>
        </Sheet>
    )
}
