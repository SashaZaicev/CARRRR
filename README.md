# CARRRR

Use Node.js 22.12+ or 24 and npm. The project uses one lockfile, `package-lock.json`.

- `npm ci` installs the locked dependencies.
- `npm start` starts Vite on port 3000.
- `npm test` renders the home page and four application routes with Redux and React Router.
- `npm run build` writes the production site to `build/`. Configure the web server to serve `index.html` for client-side routes.
- `npm audit` checks the dependency tree.
