# nixon

Barebones plugin repo for Vendetta-compatible Discord mobile clients (Kettu, Revenge, ShiggyCord), hosted on Vercel.

## Plugins

| Plugin | Description |
|--------|-------------|
| **test** | Adds `/test`, which replies with an ephemeral "test". |

Install by pasting `https://<your-vercel-domain>/test` into the Plugins page.

## Development

```
npm install
npm run build      # outputs to dist/
npm run make Name  # scaffold plugins/Name
```

## Deploy

Import the repo in Vercel. `vercel.json` already sets the build command, `dist` output, and CORS headers.
