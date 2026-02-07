'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { updateProfile } from '@/app/lib/profile-actions';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            aria-disabled={pending}
            data-testid="profile-submit-button"
        >
            {pending ? 'Updating...' : 'Update Profile'}
        </button>
    );
}

export default function ProfileForm({ user }: { user: any }) {
    const [state, dispatch] = useFormState(updateProfile, null); // Initialize with null

    return (
        <form action={dispatch} className="max-w-md bg-white p-6 rounded shadow">
            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                    Name
                </label>
                <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="name"
                    name="name"
                    type="text"
                    defaultValue={user.name || ''}
                    placeholder="Enter your name"
                    data-testid="profile-name-input"
                />
            </div>

            {state?.message && (
                <div
                    className={`mb-4 p-2 rounded ${state.success ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
                    data-testid={state.success ? "profile-success-message" : "profile-error-message"}
                >
                    {state.message}
                </div>
            )}

            <div className="flex items-center justify-between">
                <SubmitButton />
            </div>
        </form>
    );
}
