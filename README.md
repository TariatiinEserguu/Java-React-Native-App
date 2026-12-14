# PharmaCare

PharmaCare is an offline pharmacy workspace for tracking medicine batches and recording sales. It runs on
Android, iOS and the web with Expo and SQLite. Each device or browser profile keeps its own database.

[Open the web app](https://java-react-native-app.vercel.app) · [Database and design notes](docs/README.md)

![Daily overview with sales totals and stock alerts](docs/screenshots/desktop-overview.png)

| Inventory on a phone | Checkout receipt in dark mode |
| --- | --- |
| <img src="docs/screenshots/mobile-inventory.png" alt="Inventory batches and expiry filters on a phone" width="270"> | <img src="docs/screenshots/dark-mode-receipt.png" alt="Completed checkout receipt with payment and line items" width="510"> |

The screenshots use sample records and show the previous visual theme. The current UI uses navy, electric blue and lime with illustrated panels and animated interactions. See also the previous [sign-in screen](docs/screenshots/sign-in.jpg).

## Run locally

Use Node.js 24.3+ (recommended) or Node.js 22.13+ on the 22.x release line.

```sh
npm ci
npm run web
```

For Android or iOS, run `npm start` and open the project in Expo Go or use an emulator or simulator.
On a fresh database, create the first administrator. Set the pharmacy name under **More → Settings**,
then add a category and a medicine before receiving stock. Use **More → Staff accounts** to add a pharmacist or cashier.

To import real product listings, sign in as an administrator and choose **Medicines → Import eMonos catalog**.
The [eMonos](https://emonos.mn/) snapshot includes listed prices as of December 7, 2026 and starts each product at zero stock.
The [catalog data](src/db/emonosCatalog.ts) records the eMonos product ID for each entry.

To try the app with sample inventory and sales, start Expo in demo mode and choose **Use a sample account** on the sign-in screen.

```sh
EXPO_PUBLIC_DEMO_MODE=1 npm run web
```

This uses `pharmacare-demo.db`, a separate SQLite database.

## Workflows

| Screen | Actions |
| --- | --- |
| Overview | Review net sales, recent orders, and batches or medicines that need attention. |
| Medicines | Search by name or barcode, check stock, and manage the catalogue. |
| Sell | Build a cart, record prescriptions for Rx items, take payment, and issue a receipt. |
| Inventory | Receive batches, check expiry dates, and view the stock movement log. |
| More | Open orders and refunds, reports, customers, suppliers, staff accounts, settings, and backups. |

Language and theme can be switched from the app bar, desktop sidebar, or Settings. Mongolian is the default.
The interface also supports English, and choices are saved on the device.

## Checks and web export

```sh
npm test
npm run typecheck
npm run lint
npx expo export --platform web
```

Vercel serves the export from `dist/`. Keep the cross-origin headers in [vercel.json](vercel.json) so the browser
can run the SQLite WebAssembly worker. From a checkout already linked to the Vercel project, run `npx vercel deploy --prod`. Thank You!

## Project layout

| Path | Contents |
| --- | --- |
| `App.tsx`, `src/screens/` | App shell, sign-in and pharmacy screens |
| `src/components/`, `src/theme.tsx` | Shared controls, typography and colour |
| `src/i18n/locales/` | Mongolian and English interface strings |
| `src/db/` | SQLite schema, migrations, queries and sample data |
| `src/services/` | Checkout, inventory, permissions and backups |
| `tests/` | Database, workflow and translation tests |

Bundled blister-pack photo by [Melany](https://unsplash.com/photos/a-close-up-of-a-pack-of-pills-on-a-table-VK8-NUvKdqQ).
