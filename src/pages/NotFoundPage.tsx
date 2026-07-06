import { Link } from "react-router-dom";

function NotFoundPage() {
    return (
        <section className="rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-3xl font-bold">Page not found</h2>
            <p className="mt-2 text-slate-600">
                The page you are looking for does not exist.
            </p>
            <Link
                to="/"
                className="mt-6 inline-block rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white"
            >
                Back to home
            </Link>
        </section>
    );
}

export default NotFoundPage;