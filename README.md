# South Orlando Lawn Care & Landscaping — Website Demonstration Concept

Independent website demonstration concept prepared for **South Orlando Lawn Care & Landscaping** (also operating as **Florida Green Lawns**) in Orlando, FL.

This is **not** an official or live business website. Sample hours, illustrative showcase visuals, and placeholder plan descriptions are for demonstration only and should be confirmed with the business.

## Verified contact details used in this demo

- Phone: [(407) 865-4256](tel:+14078654256)
- Email: [fgreenlawns@gmail.com](mailto:fgreenlawns@gmail.com)
- Mailing / service location: PO Box 770156, Orlando, FL 32877

## Pages

- `/` Home
- `/lawn-care/` Lawn Care
- `/landscaping/` Landscaping
- `/gallery/` Gallery
- `/service-areas/` Service Areas
- `/estimate/` Free Estimate
- `/contact/` Contact

All estimate and contact forms are client-side only. They do not send network POST requests.

## Local development

```bash
npm ci
npm run dev
```

The app is configured with `basePath: "/south-orlando-lawn-care-demo"`, so local routes resolve under that prefix.

## Static export

```bash
npm run build
```

The GitHub Pages artifact is written to `out/`.

## GitHub Pages

This project is configured for:

`https://chungongf.github.io/south-orlando-lawn-care-demo/`

The workflow in `.github/workflows/deploy-pages.yml` builds the static export and deploys `out/` on pushes to `main`.
