'use server';

import { auth } from '@/auth';
import { prisma } from '@/app/lib/prisma';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const UpdateProfileSchema = z.object({
    name: z.string().min(1, 'Name is required'),
});

export async function updateProfile(prevState: any, formData: FormData) {
    const session = await auth();
    if (!session?.user?.email) {
        return { message: 'Unauthorized' };
    }

    const validatedFields = UpdateProfileSchema.safeParse({
        name: formData.get('name'),
    });

    if (!validatedFields.success) {
        return { message: 'Invalid Input' };
    }

    const { name } = validatedFields.data;

    try {
        await prisma.user.update({
            where: { email: session.user.email },
            data: { name },
        });

        revalidatePath(`/tenants/${session.user.tenantSlug}/profile`);
        return { message: 'Profile updated successfully!', success: true };
    } catch (error) {
        return { message: 'Database Error: Failed to update profile.' };
    }
}
