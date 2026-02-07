'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

export default function Modal({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        if (!dialogRef.current?.open) {
            dialogRef.current?.showModal();
        }
    }, []);

    function onDismiss() {
        router.back();
    }

    return (
        <dialog
            ref={dialogRef}
            className="backdrop:bg-black/50 backdrop:backdrop-blur-sm rounded-lg shadow-xl"
            onClose={onDismiss}
        >
            <div className="relative">
                <button
                    onClick={onDismiss}
                    className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
                >
                    Close
                </button>
                {children}
            </div>
        </dialog>
    );
}
