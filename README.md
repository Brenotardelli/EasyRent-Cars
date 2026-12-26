# EasyRent Cars

A responsive car rental demo for Madrid Barajas Airport. Compare six vehicles, select a rental period and review the full price before confirming a simulated trip.

![EasyRent home page with Madrid skyline, date search and vehicle cards](docs/preview.jpg)

## Try a booking

1. Select pick-up and return dates and choose **Search cars**.
2. Filter by category and select **Reserve**. A three-day rental of the Toyota RAV4 at €85 per day totals €255.
3. Enter fictional details such as Alex Driver, alex@example.com and +34910000000.
4. Confirm the demo booking. Reload the page or open **My bookings** in the same tab to find it again.

The fleet, specifications and rates are sample data. The app validates contact details locally and stores only a booking ID, car ID and dates in sessionStorage. It does not check live availability, collect payment, send email or reserve a vehicle.

## Run locally

Use Node.js 24 and npm. No API keys or environment variables are required.

```sh
npm ci
npm run dev
```

Run `npm run check` for ESLint, Node tests, TypeScript and the production build. Use `npm run preview` to serve the resulting build locally. GitHub Actions runs the checks on pushes and pull requests.

## Implementation

- React, TypeScript and React Router handle navigation. Search dates travel in the URL so results can be bookmarked.
- The search feature validates calendar dates and counts rental days with date-fns. The minimum rental period is one day.
- The cars feature owns the catalog, filters and vehicle cards. Tailwind CSS, local Inter fonts and WebP assets keep the UI independent of external services.
- The reservation form loads on demand with React Hook Form and Zod. The review and confirmation screens share a trip summary.

## Deploy

Build with `npm run build` and publish `dist/` at the domain root over HTTPS. Vercel and Netlify routing rules are included. On other static hosts, serve existing assets directly and rewrite other paths to `/index.html` so refreshing a nested route works.
