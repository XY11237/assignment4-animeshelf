import { Link } from "react-router-dom";
import type { Item } from "../types/item";

type ItemCardProps = {
    item: Item;
};

function ItemCard({ item }: ItemCardProps) {
    return (
        <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-500">
                        {item.creator} • {item.year}
                    </p>
                </div>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase text-slate-600">
                    {item.status}
                </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-sm">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-indigo-700">
                    {item.genre}
                </span>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-700">
                    Rating: {item.rating ?? "Not rated"}
                </span>
            </div>

            {item.note && <p className="mt-4 text-sm text-slate-600">{item.note}</p>}

            <Link
                to={`/items/${item.id}`}
                className="mt-5 inline-block rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
            >
                View details
            </Link>
        </article>
    );
}

export default ItemCard;