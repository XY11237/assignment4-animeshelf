import { Link } from "react-router-dom";
import type { Item } from "../types/item";
import { useUiStore } from "../store/useUiStore";

type ItemCardProps = {
    item: Item;
};

function ItemCard({ item }: ItemCardProps) {
    const theme = useUiStore((state) => state.theme);
    const cardClass =
        theme === "dark"
            ? "rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-sm"
            : "rounded-3xl border border-slate-200 bg-white p-5 shadow-sm";

    const titleClass = theme === "dark" ? "text-slate-100" : "text-slate-900";
    const mutedClass = theme === "dark" ? "text-slate-400" : "text-slate-500";
    const noteClass = theme === "dark" ? "text-slate-300" : "text-slate-600";

    const linkClass =
        theme === "dark"
            ? "mt-5 inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-slate-200"
            : "mt-5 inline-block rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700";

    return (
        <article className={cardClass}>
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h3 className={`text-xl font-bold ${titleClass}`}>{item.title}</h3>
                    <p className={`mt-1 text-sm ${mutedClass}`}>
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

            {item.note && <p className={`mt-4 text-sm ${noteClass}`}>{item.note}</p>}

            <Link
                to={`/items/${item.id}`}
                className={linkClass}
            >
                View details
            </Link>
        </article>
    );
}

export default ItemCard;