function AboutPage() {
    return (
        <section className="max-w-3xl">
            <h2 className="text-3xl font-bold">About AnimeShelf</h2>
            <p className="mt-4 text-slate-600">
                AnimeShelf is a personal tracker for anime, movies, and shows. It uses
                React Router for navigation, TanStack Query for server data, and Zustand
                for UI preferences.
            </p>
        </section>
    );
}

export default AboutPage;