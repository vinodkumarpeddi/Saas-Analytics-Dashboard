export default function ItemPage({ params }: { params: { id: string } }) {
    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-4">Item Details: {params.id}</h1>
            <div className="bg-white p-6 shadow rounded">
                <p className="text-gray-700">This is the full detail page for item {params.id}.</p>
            </div>
        </div>
    );
}
