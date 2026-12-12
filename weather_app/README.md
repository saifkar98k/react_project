# Weather App (work in progress)

This folder is intended to demonstrate fetching and displaying data with a custom React Hook. The current `src/App.jsx` references `useFetch` and expects `data`, `loading`, and `error` values, but does not import or define that hook. As a result, the data-fetching example is incomplete and the app does not currently run as written.

## Intended React concepts

- **Custom data-fetching Hook (`useFetch`)**: Intended to request data and expose the result, loading state, and any error to a component.
- **Loading and error states**: Intended conditional rendering for the pending and failed request states.
- **Rendering lists**: Intended use of `map` to display fetched users, with each item keyed by its ID.

> The current URL points to JSONPlaceholder's users endpoint, not a weather service. Implement a weather API request and the missing `useFetch` hook before treating this as a working weather app.

## Run locally

From this folder, install dependencies and start the Vite development server after completing the missing hook and data setup:

```bash
npm install
npm run dev
```
