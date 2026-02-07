import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { z } from "zod"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function getUser(email: string) {
    try {
        const user = await prisma.user.findUnique({
            where: { email },
            include: { tenant: true },
        })
        return user
    } catch (error) {
        console.error('Failed to fetch user:', error);
        throw new Error('Failed to fetch user.');
    }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
    providers: [
        Credentials({
            async authorize(credentials) {
                const parsedCredentials = z
                    .object({ email: z.string().email(), password: z.string().min(6) })
                    .safeParse(credentials)

                if (parsedCredentials.success) {
                    const { email, password } = parsedCredentials.data
                    const user = await getUser(email)
                    if (!user) return null

                    // In a real app, you would use bcrypt.compare here
                    // For this assignment, we use plain text password comparison as per requirements/simplicity
                    // but checking against submission.json passwords
                    if (password === user.password) return user
                }
                console.log('Invalid credentials');
                return null
            },
        }),
    ],
    callbacks: {
        async session({ session, token }) {
            if (token.sub && session.user) {
                const user = await prisma.user.findUnique({
                    where: { id: token.sub },
                    select: { role: true, tenant: { select: { slug: true } } },
                })

                if (user) {
                    session.user.role = user.role
                    session.user.tenantSlug = user.tenant.slug
                }
            }
            return session
        },
        async jwt({ token }) {
            return token
        },
    },
    pages: {
        signIn: '/login',
    },
})
