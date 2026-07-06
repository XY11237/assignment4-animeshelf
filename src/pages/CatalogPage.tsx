import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { getItems } from "../api/items";
import ItemCard from "../components/ItemCard";
import SearchBox from "../components/SearchBox";
import { useUiStore } from "../store/useUiStore";

function CatalogPage() {
    const theme = useUiStore((state) => state.theme);
    const descriptionClass =
        theme === "dark" ? "text-slate-300" : "text-slate-600";

    const emptyStateClass =
        theme === "dark"
            ? "rounded-2xl bg-slate-900 p-6 text-slate-300 shadow-sm"
            : "rounded-2xl bg-white p-6 text-slate-600 shadow-sm";

    const [searchParams] = useSearchParams();
    const query = searchParams.get("q") ?? "";

    const {
        data: items,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["items"],
        queryFn: getItems,
    });

    if (isLoading) {
        return <p className="text-slate-600">Loading catalog...</p>;
    }

    if (isError) {
        return (
            <p className="rounded-2xl bg-red-50 p-4 text-red-700">
                Could not load the catalog. Make sure json-server is running.
            </p>
        );
    }

    const safeItems = items ?? [];
    const normalizedQuery = query.trim().toLowerCase();

    const filteredItems =
        normalizedQuery === ""
            ? safeItems
            : safeItems.filter((item) =>
                item.title.toLowerCase().includes(normalizedQuery)
            );

    return (
        <section>
            <div className="mb-6">
                <h2 className="text-3xl font-bold">Catalog</h2>
                <p className={`mt-2 ${descriptionClass}`}>
                    Browse your anime shelf and open any item for details.
                </p>
            </div>

            <SearchBox />

            {safeItems.length === 0 ? (
                <p className={emptyStateClass}>
                    Your shelf is empty. Add items to db.json to start tracking them.
                </p>
            ) : filteredItems.length === 0 ? (
                <p className={emptyStateClass}>
                    No items match this search. Try a different title.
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

export default CatalogPage;