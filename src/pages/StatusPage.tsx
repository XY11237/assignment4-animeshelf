import { useQuery } from "@tanstack/react-query";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { getItems } from "../api/items";
import ItemCard from "../components/ItemCard";
import SearchBox from "../components/SearchBox";
import type { ItemStatus } from "../types/item";
import { useUiStore } from "../store/useUiStore";

const validStatuses: ItemStatus[] = ["want", "active", "done", "dropped"];

function StatusPage() {
    const theme = useUiStore((state) => state.theme);
    const descriptionClass =
        theme === "dark" ? "text-slate-300" : "text-slate-600";
    const emptyStateClass =
        theme === "dark"
            ? "rounded-2xl bg-slate-900 p-6 text-slate-300 shadow-sm"
            : "rounded-2xl bg-white p-6 text-slate-600 shadow-sm";

    const eyebrowClass =
        theme === "dark" ? "text-slate-400" : "text-slate-500";
    const { status } = useParams();
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q") ?? "";

    const isValidStatus = validStatuses.includes(status as ItemStatus);

    const {
        data: items,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["items"],
        queryFn: getItems,
    });

    if (!isValidStatus) {
        return (
            <section className="rounded-3xl bg-white p-8 shadow-sm">
                <h2 className="text-3xl font-bold">Invalid status</h2>
                <p className="mt-2 text-slate-600">
                    Please choose one of the supported status filters.
                </p>
                <Link
                    to="/"
                    className="mt-6 inline-block rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white"
                >
                    Back to catalog
                </Link>
            </section>
        );
    }

    if (isLoading) {
        return <p className="text-slate-600">Loading {status} items...</p>;
    }

    if (isError) {
        return (
            <p className="rounded-2xl bg-red-50 p-4 text-red-700">
                Could not load items. Make sure json-server is running.
            </p>
        );
    }

    const safeItems = items ?? [];
    const normalizedQuery = query.trim().toLowerCase();

    const statusItems = safeItems.filter((item) => item.status === status);

    const filteredItems = statusItems.filter((item) => {
        const matchesSearch =
            normalizedQuery === "" ||
            item.title.toLowerCase().includes(normalizedQuery);

        return matchesSearch;
    });

    return (
        <section>
            <div className="mb-6">
                <p className={`text-sm font-semibold uppercase tracking-wide ${eyebrowClass}`}>
                    Filtered list
                </p>
                <h2 className="mt-1 text-3xl font-bold capitalize">{status}</h2>
                <p className={`mt-2 ${descriptionClass}`}>
                    Showing items marked as {status}.
                </p>
            </div>

            <SearchBox />

            {filteredItems.length === 0 ? (
                <p className={emptyStateClass}>
                    No items found for this search.
                </p>
            ) : filteredItems.length === 0 ? (
                <p className={emptyStateClass}>
                    No {status} items match this search. Try a different title.
                </p>
            ) : (
                <div className="grid gap-5 md:grid-cols-2">
                    {filteredItems.map((item) => (
                        <ItemCard key={item.id} item={item} />
                    ))}
                </div>
            )}
        </section>
    );
}

export default StatusPage;