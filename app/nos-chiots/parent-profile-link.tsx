import Link from "next/link"
import type { ReactNode } from "react"

type ParentProfileLinkProps = {
    href?: string
    className: string
    "aria-label"?: string
    children: ReactNode
}

export function ParentProfileLink({ href, className, children, ...linkProps }: ParentProfileLinkProps) {
    if (!href) {
        return <div className={className}>{children}</div>
    }

    return <Link href={href} className={className} {...linkProps}>{children}</Link>
}
