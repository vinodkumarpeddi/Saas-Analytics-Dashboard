import Modal from '@/app/ui/modal';

export default function ItemModal({ params }: { params: { id: string } }) {
    return (
        <Modal>
            <div className="p-6" data-testid="item-detail-modal">
                <h2 className="text-2xl font-bold mb-4">Item Details (Modal): {params.id}</h2>
                <p className="text-gray-700">This content is loaded via an intercepting route.</p>
            </div>
        </Modal>
    );
}
