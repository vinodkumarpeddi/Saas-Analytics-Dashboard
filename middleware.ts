import { auth } from "@/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
    const isLoggedIn = !!req.auth
    const { nextUrl } = req

    const isApiAuthRoute = nextUrl.pathname.startsWith('/api/auth')
    const isPublicRoute = ['/login', '/register', '/'].includes(nextUrl.pathname)
    const isAuthRoute = ['/login', '/register'].includes(nextUrl.pathname)

    if (isApiAuthRoute) {
        return null
    }

    if (isAuthRoute) {
        if (isLoggedIn) {
            const tenantSlug = req.auth?.user?.tenantSlug || 'default'
            return NextResponse.redirect(new URL(`/tenants/${tenantSlug}/dashboard`, nextUrl))
        }
        return null
    }

    if (!isLoggedIn && !isPublicRoute) {
        return NextResponse.redirect(new URL("/login", nextUrl))
    }

    // Multi-tenancy check
    if (isLoggedIn && nextUrl.pathname.startsWith('/tenants/')) {
        const pathTenantSlug = nextUrl.pathname.split('/')[2]
        if (req.auth?.user?.tenantSlug !== pathTenantSlug) {
            // Unauthorized tenant access
            return NextResponse.redirect(new URL(`/tenants/${req.auth?.user?.tenantSlug}/dashboard`, nextUrl))
        }
    }

    return null
})

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
