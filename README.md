# SpendWise Dashboard Shell

The foundation of my Personal Budget & Expense Tracker capstone, rebuilt as a modern dashboard layout using CSS Grid and Flexbox. This week is static layout only; no functionality yet.

## Files

- `index.html` - dashboard structure
- `style.css` - all styling, theme and responsive rules
- `README.md` - this file

## What I built

- **Sidebar / navigation menu**: the SpendWise brand and five nav links (Dashboard, Expenses, Budgets, Reports, Settings). Links are arranged with Flexbox.
- **Header**: page title and subtitle on the left, a user avatar on the right, arranged with Flexbox (`justify-content: space-between`).
- **Six category cards**: Food, Transport, Rent, Entertainment, Savings and Utilities, each showing a realistic static amount and budget usage. Each card uses Flexbox for its internal layout.

## CSS Grid and Flexbox

- **Grid** is used for the overall page layout (`grid-template-areas` with sidebar, header and main) and for the card grid (`repeat(auto-fit, minmax(220px, 1fr))`).
- **Flexbox** is used inside the header, the sidebar items and each dashboard card.
- No absolute positioning is used for the layout.

## Theme with CSS custom properties

The palette is defined in `:root` with variables for brand color, accent color, surface/background color, primary text color and secondary text color (plus border and shadow variables). They are used throughout the stylesheet.

## Responsive design

A media query below 768px collapses the layout into a single column: the header, then the navigation, then the cards. I verified it with the browser DevTools Device Toolbar (Ctrl+Shift+M).

## Card micro-interactions

Cards lift slightly and gain a larger shadow on hover and on keyboard focus (cards have `tabindex="0"`). The transition uses `transform` and `box-shadow` and lasts 200ms, which is under the 250ms limit.

## Stretch goal: dark theme

A `@media (prefers-color-scheme: dark)` block overrides only the `:root` CSS variables, so the whole interface switches to a dark palette with no other changes.