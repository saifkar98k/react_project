# Props and User Cards

A small React app that displays profile cards from a list of sample users and includes a click counter.

## React concepts

- **Props**: `src/App.jsx` passes the user list to the `Welcome` component as the `user` prop.
- **Rendering lists**: `src/pages/Welcome.jsx` uses `map` to render a card for every user and assigns each card a key.
- **`useState`**: `src/App.jsx` stores the counter value.
- **Event handling and functional updates**: Clicking the counter button calls `setCount` with an updater function based on the previous value.
- **Component composition**: The app delegates the profile-card UI to `Welcome`.

## Run locally

From this folder, install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```
