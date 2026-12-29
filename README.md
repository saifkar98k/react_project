# React Learning Projects

A collection of independent React projects and exercises. Each app has its own dependencies; there is no root-level install or build command. Open an app folder and follow its README for setup details.

## Projects

| Folder | Focus |
| --- | --- |
| [BlogSpot](./BlogSpot/) | Blog app using Appwrite and TinyMCE; `my-app/` is a separate Redux Toolkit example |
| [Custom_Hook](./Custom_Hook/) | Custom Hooks and hook composition |
| [GH_Detail](./GH_Detail/) | GitHub details example; `my-react-router-app/` is a separate React Router app |
| [KeyGenerator](./KeyGenerator/) | Controlled inputs, effects, refs, and password generation |
| [Login_form](./Login_form/) | Form state, props, callbacks, and conditional rendering |
| [Props](./Props/) | Props, list rendering, and event handling |
| [ReduxToolkit](./ReduxToolkit/) | Redux Toolkit |
| [Tesla_routing](./Tesla_routing/) | Routing example; `my-app/` is a separate React Router app |
| [Theme_Context_api](./Theme_Context_api/) | Context API and theming |
| [Todo_context_local_storage](./Todo_context_local_storage/) | Todo state and local storage |
| [weather_app](./weather_app/) | Work in progress; see its README for current limitations |

## Run an app

For a Vite app, change to its folder, install dependencies, and start the development server:

```bash
cd Custom_Hook
npm install
npm run dev
```

Repeat those commands in the folder for the app you want to run. For nested apps, use the nested app folder (for example, `BlogSpot/my-app`).

## Configuration

Keep local credentials and settings in `.env` or `.env.local` files. These files are ignored by Git; commit only example templates such as `.env.example`, with placeholder values.
