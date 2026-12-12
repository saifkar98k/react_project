# Custom Hook: Counter

A small counter app demonstrating how to extract reusable stateful logic into a custom React Hook.

## React concepts

- **Custom Hook (`useCounter`)**: `src/hooks/useCounter.js` encapsulates the counter state and its increment, decrement, and reset actions.
- **`useState`**: The hook stores the count and updates it when an action is called.
- **Hook composition**: `src/App.jsx` calls `useCounter` and uses the returned values to render the count and wire up the buttons.

## Run locally

From this folder, install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```
