# TanStack Start: SSR-off root loader skipped on an unknown URL

```sh
npm install
npm run build && npm run preview   # or: npm run dev
```

Open `/nope`: "Cannot read properties of undefined (reading 'name')". `/` works.

Works on `@tanstack/router-core` 1.171.15, broken from 1.171.16 (#7805) through 1.171.39.
