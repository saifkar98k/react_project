# Password Generator

A React app that generates a customizable password, with options for its length and whether to include numbers, and a button to copy it.

## React concepts

- **`useState`**: Stores the generated password, the include-numbers setting, and the selected length.
- **Controlled inputs**: The checkbox and range slider read from React state and update it through `onChange`.
- **`useEffect`**: Regenerates the password when its length or number-inclusion setting changes.
- **`useRef`**: Keeps a reference to the password input so the copy action can select its text.
- **Component composition**: `src/App.jsx` renders the generator component from `src/Homepage/Homepage.jsx`.

> Passwords are generated with `Math.random()` for this learning demo. This is not a cryptographically secure password generator.

## Run locally

From this folder, install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```
