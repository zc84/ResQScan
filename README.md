# ResQScan Interactive Prototype

Client-only React prototype based on the ResQScan assessment report. The experience
is presented in a rugged Android tablet frame and simulates the EMS
scan-to-alert-to-documentation workflow.

## Prototype login

- Username: `admin`
- Password: `Toriabra`

Authentication and all clinical data are mocked in the browser. There is no backend,
API, or external service.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Render

The included `render.yaml` defines a Render Static Site with SPA routing. Create a
new Blueprint in Render and select this repository.
