import { useParams } from "react-router-dom";

function ItemDetailPage() {
    const { id } = useParams();

    return (
        <section>
            <h2 className="text-3xl font-bold">Item Detail</h2>
            <p className="mt-2 text-slate-600">Item id: {id}</p>
        </section>
    );
}

export default ItemDetailPage;