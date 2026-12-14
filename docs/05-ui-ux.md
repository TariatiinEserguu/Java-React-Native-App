# 5. Interface and navigation

## 5.1 Navigation map

```mermaid
flowchart TD
    Login[Login] --> Tabs
    subgraph Tabs["Bottom tab bar"]
        T1[🏠 Dashboard]
        T2[💊 Medicines]
        T3[🛒 Sell]
        T4[📦 Inventory]
        T5[☰ More]
    end
    T2 --> M1[Medicine detail] --> M2[Add / edit medicine]
    M1 --> I2
    T3 --> C1[Cart] --> C2[Checkout] --> C3[Receipt]
    C1 --> RX[Prescription form]
    T4 --> I1[Batch list] --> I2[Batch detail & movement history]
    T4 --> I3[Receive stock]
    I2 --> I4[Adjust / write off]
    T5 --> O1[Orders] --> O2[Order detail] --> O3[Refund]
    T5 --> CU[Customers] --> CU2[Customer detail + orders]
    T5 --> SU[Suppliers]
    T5 --> RP[Reports]
    T5 --> US[Staff accounts]
    T5 --> ST[Settings & backup]
    T5 --> SQL[SQL console — dev only]
```

The same five tabs appear in a bottom bar on phones and a sidebar on wider screens. Less frequent screens go under **More**.

## 5.2 Screen specifications

### Login
- Sign in with a username and password. The password field has a show/hide control.
- On a fresh database, the form creates the first administrator.
- With demo mode enabled, **Use a sample account** opens the sample workspace as an administrator, pharmacist or cashier.
- On wide screens, an illustrated capsule panel and short description sit beside the form. The artwork gently drifts once, then settles. On phones, the form follows the app bar.

### Dashboard
- The heading shows the date alongside shortcuts to a new sale, medicine search, and stock receipt for staff who can receive stock.
- A personal greeting and illustrated welcome panel introduce the workspace; labeled sections separate today's metrics from activity and inventory.
- Four cards show net sales and order count for the day, sellable units, and stock value at cost.
- **Needs attention** opens the relevant expired, expiring or low-stock filter. On phones this panel appears above recent sales.
- The wider layout pairs recent sales and low stock with the attention queue and batch expiry list.

### Medicines (catalogue)
- Search bar (brand, generic name, barcode) + filter chips: category, *Rx only*, *Low stock*, *Out of stock*, *Inactive*.
- Row: brand + strength, generic name, price, stock badge (green / amber "low" / red "out"), **Rx** badge.
- **+ Add** (Admin, Pharmacist). Detail screen shows batches, total stock, last sold.

### Sell (point of sale)
```
┌──────────────────────────────┐
│ 🔍 Search medicine…          │
│ Panadol 500mg     2,500₮  [+]│
│ Amoxil 500mg Rx   8,900₮  [+]│
├──── Cart (3) ────────────────┤
│ Panadol 500mg   [-] 2 [+]  5,000│
│ Vit C 1000mg    [-] 1 [+] 12,000│
│ Customer: Walk-in  ▾         │
│ Discount: 0₮                 │
│ TOTAL               17,000₮  │
│ [ Save ]   [  Checkout  ]    │
└──────────────────────────────┘
```
- `+` disabled when no sellable stock; quantity can't exceed sellable stock.
- Rx item opens the prescription form first (pharmacist only).
- Checkout sheet: payment method (Cash / Card / QPay / Other) → **Confirm**.
- Receipt: pharmacy name, order number, date, cashier, lines, total, payment method, footer. **New sale** button.

### Inventory
- Segments: **Batches** / **Movement log**; filter chips: All, Sellable, Near expiry, Expired, Quarantined, Empty.
- Row: medicine, batch no., remaining / received, expiry date with coloured chip, supplier.
- **Receive stock** (form from activity diagram A).
- Batch detail: movement timeline (+40 RECEIPT, −3 SALE PC-…-0007, −1 ADJUSTMENT "count"), buttons **Adjust**, **Write off**, **Quarantine**.

### Orders
- Filters: date range, status, staff. Row: order number, time, customer, items count, total, status chip.
- Detail: lines with batches used, payment, totals, refunds. **Refund** (Pharmacist/Admin), **Cancel** (pending only), **Resume** (pending only).

### Customers
- Search by name/phone, **+ Add**. Detail: contact info, order count, total spent, order list.

### Reports
- Report picker + date range chips (Today, 7, 30, 90 days, 1 year) (see [chapter 7](07-reports.md)). Each report shows a table and a short summary line.

### Settings & More
- Settings: pharmacy name, expiry warning days, default min stock, auto-lock.
- Backup: **Create backup** (saves/shares a `.db` file with date in the name), **Restore** (pick file → confirm → app restarts).
- Staff accounts (Admin): list, add, change role, deactivate, reset password.
- About: version, schema version, data counts.

## 5.3 Design system

| Element | Guideline |
| --- | --- |
| Colours | Navy (`#141D38`) anchors the sidebar and illustrated panels. Electric blue (`#4355DB`) highlights actions on cool white surfaces, and lime (`#D6F68A`) highlights the active navigation and sales card. Dark mode uses ink surfaces and a lighter blue accent. Violet marks prescription-only medicines, green means healthy stock, amber flags low stock or approaching expiry, and red flags expired or out-of-stock items. Shared colours live in `src/theme.tsx`. |
| Typography | IBM Plex Sans (400/500/600/700): unmistakable I/l/1 and 0/O for drug names and lot numbers, Mongolian Cyrillic and the ₮ sign, tabular figures. 24 pt titles, 15 pt body, 13 pt captions, sentence-case headings; numbers right-aligned |
| Touch | Minimum 44 × 44 pt targets, 8 pt spacing grid, primary action at bottom within thumb reach |
| Feedback | Toast for success, inline red text for field errors, confirmation dialog for destructive actions |
| Empty states | Explain and offer the action, e.g. "No batches yet — **Receive stock**" |
| Accessibility | Labels on icon buttons, don't use colour alone (add text: "Expired"), support system font scaling and dark mode |
| Money | `12,500₮`; never show decimals |
| Dates | Written per language (`Oct 28, 2026` / `2026 оны 10-р сарын 28`); form input stays `YYYY-MM-DD`. Helper text: "in 23 days" / "3 days ago" |
| Language | Mongolian (default) and English, switchable at any time; stored data is never translated |
| Theme | Light and dark; follows the device until the user chooses, then the choice is remembered |
| Navigation | Bottom tabs on phones, a scrollable side rail and workspace breadcrumb from 900 px wide; one icon family (Ionicons outline). The extra offline information card appears only when there is sufficient vertical space. |
| Motion | Controls react in 140–320 ms: sheets rise, highlights slide, cards arrive in sequence, buttons lift on hover, and presses get a small spring. The capsule illustration drifts for 3.6 seconds on mount, then stops. Nothing loops except loading skeletons. With *reduce motion* on, only short fades remain. Timings live in `src/components/motion.tsx`. |
