# AnimeShelf

AnimeShelf is a React and TypeScript app for tracking anime, movies, and shows. Users can browse a shelf, filter items by status, search by title, open detail pages, and update each item's status, rating, and note.

## Theme

The theme is an anime shelf tracker. The app uses anime, movies, and shows as shelf items. Each item has a title, creator, year, genre, status, rating, and note.

The app supports four shelf statuses:

- Want
- Active
- Done
- Dropped

The UI also includes light/dark theme switching and compact/comfortable density controls.

## Features

- Browse all shelf items on the home page
- View item detail pages with React Router
- Filter items by status:
  - Want
  - Active
  - Done
  - Dropped
- Search items by title using URL search parameters
- Refresh or paste a search URL and keep the same search query
- Update item status with a TanStack Query mutation
- Update item rating with a TanStack Query mutation
- Update item note with a TanStack Query mutation
- Refetch item data after updates with query invalidation
- Show loading and error states for query pages
- Show a not found message for invalid item detail pages
- Persist UI preferences with Zustand:
  - Light / dark theme
  - Compact / comfortable density
- Uses json-server as a mock backend

## Tech Stack

- React
- TypeScript
- React Router
- TanStack Query
- Zustand
- Tailwind CSS
- json-server
- Vite

## Getting Started

Install dependencies:

    npm install

Start the mock backend:

    npm run server

In a second terminal, start the React app:

    npm run dev

The app usually runs at:

    http://localhost:5173

The json-server backend runs at:

    http://localhost:3001

## Resetting Data

During testing, item updates modify `db.json`.

To reset the database back to the seed data:

    npm run reset-db

## Build

To check the TypeScript build and production bundle:

    npm run build

## Screenshots

Home page:

![Home page](screenshots/home.png)

Home page in dark mode:

![Home page in dark mode](screenshots/home-dark-mode.png)

Detail page in dark mode:

![Detail page in dark mode](screenshots/detail-dark-mode.png)

Dark mode controls:

![Dark mode controls](screenshots/dark-mode.png)

## Stretch Features

No stretch features were completed for this version. The focus was on completing the required React Router, TanStack Query, Zustand, Tailwind, and json-server features.

## Project Structure

    src/
      api/
        items.ts
      components/
        ItemCard.tsx
        Layout.tsx
        SearchBox.tsx
      pages/
        AboutPage.tsx
        CatalogPage.tsx
        ItemDetailPage.tsx
        NotFoundPage.tsx
        StatusPage.tsx
      store/
        useUiStore.ts
      types/
        item.ts

## Notes

This project uses a single API base URL in `src/api/items.ts`.

TanStack Query is used for data fetching and mutations. Successful mutations invalidate the item query cache so the UI stays updated after edits.

Zustand is used only for UI preferences such as theme and density. Server data stays in TanStack Query instead of being stored in Zustand.