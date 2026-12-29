# BlogSpot

BlogSpot is a responsive React blog app with Appwrite TablesDB, Appwrite Storage, and TinyMCE. The UI is built with React and CSS.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and fill in the values below.
3. Run `npm run dev`.

## Environment

| Variable | Value |
| --- | --- |
| `VITE_APPWRITE_URL` | Your Appwrite endpoint, ending in `/v1` |
| `VITE_PROJECT_ID` | Appwrite project ID |
| `VITE_DATABASE_ID` | TablesDB database ID |
| `VITE_TABLE_ID` | Posts table ID |
| `VITE_BUCKET_ID` | Featured-image bucket ID |
| `VITE_TINYMCE_API_KEY` | TinyMCE Cloud API key |

Vite values are visible in the browser. Never put an Appwrite server API key in a `VITE_` variable.

## Appwrite setup

- Enable Email/Password authentication and add your local and deployed domains as Web platforms.
- Create a posts table with required `title` and `userid` columns plus `content`, `imagefeatured`, and `status`.
- Enable row security on the posts table. Set table `Read` and `Create` permissions to `Users`; new rows are readable by signed-in users and editable/deletable by their author.
- Enable file security on the featured-image bucket. Set bucket `Read` and `Create` permissions to `Users`; new images are readable by signed-in users and editable/deletable by their uploader.
- Update existing post rows and image files to grant `Read` to `Users`; old public permissions are not changed automatically.
- Explore and individual story pages require sign-in. Guests can log in or register to continue to the requested story.

## Pages

- `/` — BlogSpot home
- `/explore` — active stories for signed-in users
- `/post/:postId` — full story for signed-in users
- `/about` — product information
- `/login` and `/register` — Appwrite authentication
- `/create-blog` — protected TinyMCE editor
- `/edit-blog/:postId` — protected author editing

TinyMCE content is sanitized before saving and rendering. Story formatting is retained while unsafe tags and attributes are removed.
