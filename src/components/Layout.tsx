import { NavLink, Outlet } from "react-router-dom";
import { useUiStore } from "../store/useUiStore";

function Layout() {
    const theme = useUiStore((state) => state.theme);
    const density = useUiStore((state) => state.density);
    const toggleTheme = useUiStore((state) => state.toggleTheme);
    const setDensity = useUiStore((state) => state.setDensity);
    const linkClass = ({ isActive }: { isActive: boolean }) => {
        if (theme === "dark") {
            return isActive
                ? "rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950"
                : "rounded-full px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800 hover:text-white";
        }

        return isActive
            ? "rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
            : "rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100";
    };
    
    const pageClass =
        theme === "dark"
            ? "min-h-screen bg-slate-950 text-slate-100"
            : "min-h-screen bg-slate-50 text-slate-900";

    const headerClass =
        theme === "dark"
            ? "border-b border-slate-800 bg-slate-900"
            : "border-b border-slate-200 bg-white";

    const descriptionClass = theme === "dark" ? "text-slate-400" : "text-slate-500";

    const mainClass =
        density === "compact"
            ? "mx-auto max-w-6xl px-4 py-4"
            : "mx-auto max-w-6xl px-4 py-8";

    return (
        <div className={pageClass}>
            <header className={headerClass}>
                <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">AnimeShelf</h1>
                        <p className={`text-sm ${descriptionClass}`}>
                            Track anime, movies, and shows you want to watch.
                        </p>
                    </div>

                    <nav className="flex flex-wrap gap-2">
                        <NavLink to="/" end className={linkClass}>
                            Home
                        </NavLink>
                        <NavLink to="/list/want" className={linkClass}>
                            Want
                        </NavLink>
                        <NavLink to="/list/active" className={linkClass}>
                            Active
                        </NavLink>
                        <NavLink to="/list/done" className={linkClass}>
                            Done
                        </NavLink>
                        <NavLink to="/list/dropped" className={linkClass}>
                            Dropped
                        </NavLink>
                        <NavLink to="/about" className={linkClass}>
                            About
                        </NavLink>
                    </nav>
                    <div className="flex flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={toggleTheme}
                            className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold"
                        >
                            {theme === "light" ? "Dark mode" : "Light mode"}
                        </button>

                        <button
                            type="button"
                            onClick={() =>
                                setDensity(density === "comfortable" ? "compact" : "comfortable")
                            }
                            className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold"
                        >
                            {density === "comfortable" ? "Compact" : "Comfortable"}
                        </button>
                    </div>
                </div>
            </header>

            <main className={mainClass}>
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;