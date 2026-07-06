import { useSearchParams } from "react-router-dom";
import { useUiStore } from "../store/useUiStore";

function SearchBox() {
    const theme = useUiStore((state) => state.theme);
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get("q") ?? "";

    const labelClass = theme === "dark" ? "text-slate-200" : "text-slate-700";

    const inputClass =
        theme === "dark"
            ? "w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-slate-300"
            : "w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-slate-900";

    function handleChange(value: string) {
        const nextParams = new URLSearchParams(searchParams);

        if (value.trim() === "") {
            nextParams.delete("q");
        } else {
            nextParams.set("q", value);
        }

        setSearchParams(nextParams);
    }

    return (
        <div className="mb-6">
            <label
                htmlFor="item-search"
                className={`mb-2 block text-sm font-semibold ${labelClass}`}
            >
                Search by title
            </label>
            <input
                id="item-search"
                type="search"
                value={query}
                onChange={(event) => handleChange(event.target.value)}
                placeholder="Try Naruto, Frieren, or Dune..."
                className={inputClass}
            />
        </div>
    );
}

export default SearchBox;