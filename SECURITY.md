# Security

This app is a static PWA. It does not send food or supplement data to a server.

- State is stored only in `localStorage` under `sp-21-day:v1`.
- Incoming JSON is schema-checked. Unknown keys, prototype keys, and non-boolean check values are dropped.
- External links use `rel="noreferrer"`.
- Production HTML sets a restrictive Content-Security-Policy. `connect-src` allows `ws:` / `wss:` for local Vite only.
- No analytics, no auth, no environment secrets.

Report issues by opening a GitHub issue on the repo you publish this to.
