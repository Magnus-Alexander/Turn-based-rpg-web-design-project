# React + Vite

## Database setup

The save-game API uses PostgreSQL. Set `DATABASE_URL` to your PostgreSQL connection string in a local `.env.local` or `.env` file, or in your hosting provider's environment settings. The server creates the `game_save` table automatically.

Neon CLI writes connection details to `.env.local`. For manual local setup, copy `.env.example` to `.env` and replace the example value with your database connection string. Run `npm start` and `npm run dev` in separate terminals. Do not commit either env file.

For Render, set `DATABASE_URL` in the web service's Environment settings. The app can use Render's free web service with an external PostgreSQL provider, without a persistent disk.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
