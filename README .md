# Fieldwork Marketplace

Fieldwork is a static frontend prototype for a marketplace that brings independent professionals, client projects, and creator-made digital products into one place.

The prototype demonstrates the main screens and navigation of that marketplace. It uses sample content and browser-side interactions; it is not connected to an authentication service, database, payment provider, messaging service, or marketplace API.

## Project structure

```text
fieldwork-marketplace/
├── index.html
├── explore.html
├── jobs.html
├── freelancer.html
├── job.html
├── product.html
├── dashboard.html
├── workspace.html
├── wallet.html
├── messages.html
├── profile.html
├── my-products.html
├── login.html
├── app.js
├── style.css
└── README.md
```

Each HTML file provides the page entry point and sets a `data-page` value on the `<body>`. The shared `app.js` reads that value, renders the corresponding page inside `#app`, and adds the common header and footer. The shared `style.css` contains the visual system and responsive layout rules.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Landing page with marketplace introduction, featured freelancers, sample jobs, digital products, and a collaboration overview. |
| `explore.html` | Browse sample freelancers, jobs, and digital products using the category tabs and search field. |
| `jobs.html` | Browse the sample job listings and search their visible content. |
| `freelancer.html` | View a sample freelancer profile, including skills, experience, reviews, rates, and availability. |
| `job.html` | View a sample project brief, requirements, client information, and project details. |
| `product.html` | View a sample digital product listing, its contents, requirements, creator, and purchase information. |
| `dashboard.html` | View a sample freelancer dashboard with project, proposal, profile, wallet, activity, and schedule information. |
| `workspace.html` | View a sample project workspace with progress, milestones, deliverables, and project details. |
| `wallet.html` | View sample balances and transaction history. |
| `messages.html` | View a sample conversation interface. Sending a message adds it to the current page in the browser. |
| `profile.html` | View editable-looking profile fields, skills, and portfolio information. |
| `my-products.html` | View sample creator-product statistics, listings, and customer questions. |
| `login.html` | Switch between sign-in and account-creation form layouts. |

## Features demonstrated

- Shared navigation and footer across pages.
- Responsive layouts for desktop, tablet, and mobile widths.
- Landing page sections for freelancers, opportunities, and digital products.
- Marketplace tabs for switching between sample freelancers, jobs, and products.
- Text search for visible marketplace listings and job listings.
- Sample freelancer, job, and product detail pages.
- Dashboard, project workspace, wallet, messages, profile, and creator-product screens.
- Browser-side feedback messages for selected prototype actions.
- A message form that appends a message to the visible conversation.

## Run locally

No package installation, build step, or development server is required.

1. Download and extract the project folder.
2. Open `index.html` in a modern web browser.

For a local development workflow, open the project folder in an editor such as Visual Studio Code and run it with the Live Server extension. Then open the local URL provided by the extension.

The stylesheet imports DM Sans and Manrope from Google Fonts. An internet connection is needed to load those web fonts; the page has sans-serif fallback fonts if they cannot be reached.

## Implementation

- **HTML:** individual page entry points.
- **CSS:** shared styling, layout, and responsive breakpoints.
- **JavaScript:** sample data, page rendering, navigation-related markup, search, tabs, form handling, and prototype notifications.
- **External runtime dependencies:** none are required to run the local prototype. Google Fonts is an external font resource.

The project does not currently include a package manager configuration or a compilation/bundling step.

## Prototype scope and limitations

The current implementation is a frontend demonstration. The following points are important when evaluating or extending it:

- Marketplace people, jobs, products, transactions, messages, profile details, and dashboard figures are hard-coded sample content in `app.js`.
- There is no backend, database, API integration, or persistent data storage.
- The sign-in and sign-up form only displays a demo notice; it does not authenticate or create accounts.
- Payment, checkout, withdrawals, proposals, bookmarks, product publishing, portfolio editing, and several other actions display prototype feedback rather than completing a real transaction or saving data.
- Messages typed into the conversation are appended to the current page only. They are not sent to another user or saved.
- Search filters the currently rendered sample content in the browser. It does not query a server.
- The landing-page search navigates to `explore.html` with a query parameter; the current explore page does not initialize its search field from that parameter.
- The category and budget controls shown in the explore sidebar are interface elements; the current JavaScript does not implement filtering for every control.
- The mobile navigation control currently displays a notification rather than opening a navigation menu.

These are implementation boundaries of the supplied prototype, not claims about a deployed service.

## Extending the project

A production implementation would need additional work beyond this frontend, including:

1. A backend and database for accounts, profiles, jobs, products, contracts, messages, and transactions.
2. Authentication, authorization, and validation for protected actions.
3. API integration for marketplace search and data retrieval.
4. A payment provider and server-side handling of purchases, balances, fees, and withdrawals.
5. Persistent messaging and notification delivery.
6. Server-side validation, error handling, security controls, and tests.
7. Accessibility testing and browser/device testing before deployment.

These are possible next steps; they are not implemented in the current project.
