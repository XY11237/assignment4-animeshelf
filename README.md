# AnimeShelf

AnimeShelf is a React and TypeScript app for tracking anime, movies, and shows. Users can browse a shelf, filter items by status, search by title, open detail pages, and update each item's status, rating, and note.

## Theme

The theme is an anime shelf tracker. The app uses anime, movies, and shows as shelf items, with light/dark mode and compact/comfortable density controls.

## Features

- Browse all shelf items on the home page
- View item detail pages with React Router
- Filter items by status: Want, Active, Done, Dropped
- Search items by title using URL search parameters
- Update item status, rating, and note with TanStack Query mutations
- Persist UI preferences with Zustand
- Switch between light and dark theme
- Switch between compact and comfortable density
- Uses json-server as a mock backend

## Tech Stack

- React
- TypeScript
- React Router
- TanStack Query
- Zustand
- Tailwind CSS
- json-server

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

During testing, item updates modify db.json.

To reset the database back to the seed data:

    npm run reset-db

## Build

To check the TypeScript build and production bundle:

    npm run build

## Screenshots

Add screenshots here before submission if required by the assignment.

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

This project uses a single API base URL in src/api/items.ts. TanStack Query is used for data fetching and mutations, and successful mutations invalidate the item query cache so the UI stays updated after edits.
