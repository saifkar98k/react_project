# Login Form

A simple login-form demo that checks submitted credentials against a small, hard-coded list of sample users.

## React concepts

- **`useState`**: Tracks the username and password input values, as well as whether the mock login succeeded.
- **Controlled inputs**: Each input displays its state value and updates it with `onChange`.
- **Props and callbacks**: `src/App.jsx` passes the sample users and login state to `LoginForm`; the form calls the passed setter when validation succeeds or fails.
- **Conditional rendering**: `src/App.jsx` shows the form until the login state changes to success.
- **Array methods**: `find` checks the submitted credentials against the sample users.

> This is a front-end learning example, not real authentication. Credentials are hard-coded and should not be used to protect an application.

## Run locally

From this folder, install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```
