import { NavLink, Outlet } from "react-router-dom";

function Layout() {
    const linkClass = ({ isActive }: { isActive: boolean }) =>
        isActive
            ? "rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
            : "rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100";

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <header className="border-b border-slate-200 bg-white">
                <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">AnimeShelf</h1>
                        <p className="text-sm text-slate-500">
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
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-4 py-8">
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;