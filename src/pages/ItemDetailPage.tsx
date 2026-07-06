import type React from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { getItem, updateItem } from "../api/items";
import type { ItemStatus } from "../types/item";
import { useUiStore } from "../store/useUiStore";

const statusOptions: ItemStatus[] = ["want", "active", "done", "dropped"];

function ItemDetailPage() {
    const theme = useUiStore((state) => state.theme);
    const { id } = useParams();
    const itemId = Number(id);
    const queryClient = useQueryClient();

    const panelClass =
        theme === "dark"
            ? "rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-sm"
            : "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm";

    const mutedClass = theme === "dark" ? "text-slate-300" : "text-slate-600";

    const smallMutedClass = theme === "dark" ? "text-slate-400" : "text-slate-500";

    const formPanelClass =
        theme === "dark"
            ? "mt-6 rounded-2xl bg-slate-800 p-5"
            : "mt-6 rounded-2xl bg-slate-50 p-5";

    const inputClass =
        theme === "dark"
            ? "mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100"
            : "mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900";

    const innerCardClass =
        theme === "dark"
            ? "rounded-2xl bg-slate-800 p-5"
            : "rounded-2xl bg-slate-50 p-5";

    const selectClass =
        theme === "dark"
            ? "mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100"
            : "mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900";

    const valueTextClass =
        theme === "dark" ? "mt-2 text-2xl font-bold text-slate-100" : "mt-2 text-2xl font-bold text-slate-900";

    const backLinkClass =
        theme === "dark"
            ? "mb-6 inline-block text-sm font-semibold text-slate-300 hover:text-white"
            : "mb-6 inline-block text-sm font-semibold text-slate-600 hover:text-slate-900";

    const actionButtonClass =
        theme === "dark"
            ? "mt-3 rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-slate-200 disabled:cursor-not-allowed disabled:bg-slate-500"
            : "mt-3 rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400";

    const {
        data: item,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["items", itemId],
        queryFn: () => getItem(itemId),
        enabled: Number.isFinite(itemId),
    });

    const statusMutation = useMutation({
        mutationFn: (status: ItemStatus) => updateItem(itemId, { status }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["items"] });
        },
    });

    const ratingMutation = useMutation({
        mutationFn: (rating: number | null) => updateItem(itemId, { rating }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["items"] });
        },
    });

    const noteMutation = useMutation({
        mutationFn: (note: string | null) => updateItem(itemId, { note }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["items"] });
        },
    });

    function handleNoteSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const noteValue = formData.get("note");
        const noteText = typeof noteValue === "string" ? noteValue.trim() : "";

        noteMutation.mutate(noteText === "" ? null : noteText);
    }

    function handleRatingChange(value: string) {
        const nextRating = value === "none" ? null : Number(value);
        ratingMutation.mutate(nextRating);
    }

    function handleStatusChange(status: ItemStatus) {
        statusMutation.mutate(status);
    }

    if (!Number.isFinite(itemId)) {
        return (
            <section className="rounded-3xl bg-white p-8 shadow-sm">
                <h2 className="text-3xl font-bold">Invalid item id</h2>
                <p className="mt-2 text-slate-600">
                    This item page does not have a valid numeric id.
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
        return <p className="text-slate-600">Loading item details...</p>;
    }

    if (isError) {
        return (
            <p className="rounded-2xl bg-red-50 p-4 text-red-700">
                Could not load this item. Make sure json-server is running.
            </p>
        );
    }

    if (!item) {
        return (
            <section className="rounded-3xl bg-white p-8 shadow-sm">
                <h2 className="text-3xl font-bold">Item not found</h2>
                <p className="mt-2 text-slate-600">
                    There is no item with this id in your shelf.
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

    return (
        <section>
            <Link
                to="/"
                className={backLinkClass}
            >
                ← Back to catalog
            </Link>

            <article className={panelClass}>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <p className={`text-sm font-semibold uppercase tracking-wide ${smallMutedClass}`}>
                            {item.genre}
                        </p>
                        <h2 className="mt-2 text-4xl font-bold">{item.title}</h2>
                        <p className={`mt-2 ${mutedClass}`}>
                            {item.creator} • {item.year}
                        </p>
                    </div>

                    <span className="w-fit rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold uppercase text-slate-600">
                        {item.status}
                    </span>
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-[0.7fr_1fr_0.7fr]">
                    <div className={innerCardClass}>
                        <h3 className={`text-sm font-semibold uppercase tracking-wide ${smallMutedClass}`}>
                            Rating
                        </h3>
                        <p className={valueTextClass}>
                            {item.rating ? `${item.rating}/5` : "Not rated"}
                        </p>
                    </div>

                    <div className={innerCardClass}>
                        <label
                            htmlFor="rating"
                            className={`text-sm font-semibold uppercase tracking-wide ${smallMutedClass}`}>
                            Change rating
                        </label>

                        <select
                            id="rating"
                            value={item.rating ?? "none"}
                            onChange={(event) => handleRatingChange(event.target.value)}
                            disabled={ratingMutation.isPending}
                            className={selectClass}
                        >
                            <option value="none">Not rated</option>
                            <option value="1">1 / 5</option>
                            <option value="2">2 / 5</option>
                            <option value="3">3 / 5</option>
                            <option value="4">4 / 5</option>
                            <option value="5">5 / 5</option>
                        </select>

                        {ratingMutation.isPending && (
                            <p className={`mt-2 text-sm ${smallMutedClass}`}>Saving rating...</p>
                        )}

                        {ratingMutation.isError && (
                            <p className="mt-2 text-sm text-red-600">
                                Could not save rating. Please try again.
                            </p>
                        )}
                    </div>

                    <div className={innerCardClass}>
                        <h3 className={`text-sm font-semibold uppercase tracking-wide ${smallMutedClass}`}>
                            Current status
                        </h3>
                        <p className={`${valueTextClass} capitalize`}>{item.status}</p>
                    </div>
                </div>

                <form
                    onSubmit={handleNoteSubmit}
                    className={formPanelClass}
                >
                    <label
                        htmlFor="note"
                        className={`text-sm font-semibold uppercase tracking-wide ${smallMutedClass}`}
                    >
                        Note
                    </label>

                    <textarea
                        id="note"
                        name="note"
                        defaultValue={item.note ?? ""}
                        rows={4}
                        className={inputClass}
                    />

                    <button
                        type="submit"
                        disabled={noteMutation.isPending}
                        className={actionButtonClass}
                    >
                        {noteMutation.isPending ? "Saving note..." : "Save note"}
                    </button>

                    {noteMutation.isError && (
                        <p className="mt-2 text-sm text-red-600">
                            Could not save note. Please try again.
                        </p>
                    )}
                </form>

                <div className={`mt-6 ${innerCardClass}`}>
                    <label
                        htmlFor="status"
                        className={`text-sm font-semibold uppercase tracking-wide ${smallMutedClass}`}
                    >
                        Change status
                    </label>

                    <select
                        id="status"
                        value={item.status}
                        onChange={(event) =>
                            handleStatusChange(event.target.value as ItemStatus)
                        }
                        disabled={statusMutation.isPending}
                        className={selectClass}
                    >
                        {statusOptions.map((status) => (
                            <option key={status} value={status}>
                                {status}
                            </option>
                        ))}
                    </select>

                    {statusMutation.isPending && (
                        <p className={`mt-2 text-sm ${smallMutedClass}`}>Saving status...</p>
                    )}

                    {statusMutation.isError && (
                        <p className="mt-2 text-sm text-red-600">
                            Could not save status. Please try again.
                        </p>
                    )}
                </div>
            </article>
        </section>
    );
}

export default ItemDetailPage;