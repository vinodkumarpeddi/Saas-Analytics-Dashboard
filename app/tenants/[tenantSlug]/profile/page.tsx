import { auth } from '@/auth';
import { notFound, redirect } from 'next/navigation';
import { prisma } from '@/app/lib/prisma';
import ProfileForm from '@/app/ui/profile-form';

export default async function ProfilePage({ params }: { params: { tenantSlug: string } }) {
    const session = await auth();
    if (!session?.user) return redirect('/login');

    if (session.user.tenantSlug !== params.tenantSlug) {
        return redirect(`/tenants/${session.user.tenantSlug}/profile`);
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
    });

    if (!user) return notFound();

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">Profile Settings</h1>
            <ProfileForm user={user} />
        </div>
    );
}
