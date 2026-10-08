# Personal Budget & Expense Tracker

A budget tracker website built with HTML and CSS. It will gain real functionality with JavaScript in later weeks.

## Files

- `index.html` - page structure (unchanged in Week 3)
- `style.css` - all styling
- `logo.svg` - the logo image
- `README.md` - this file

## Week 3: Visual Identity (CSS only)

### Color palette
A small, consistent palette defined as CSS variables in `:root`:
- Deep navy (`#1e3a5f`) for headings and the table header
- Teal (`#2a9d8f`) for buttons, card accents and focus states
- Light blue-gray (`#eef3f8`) for the page background
- White cards with soft borders for content

The palette is applied to the page background, headings, buttons, table header, table rows and form focus states.

### Typography
Google Fonts are loaded with `@import` in `style.css`:
- **Poppins** for the main headings, section headings, table headers and buttons
- **Inter** for body text, labels, form inputs and table content

This gives a clear hierarchy: bold headings, clean readable body text.

### Table and form styling
- Table: padding in every cell, borders with `border-collapse`, a navy header row, alternating row colors with `tbody tr:nth-child(even)`, and a hover highlight
- Form: padded inputs and dropdown with borders and rounded corners, a teal focus ring, and a full-width teal button with a hover state and pointer cursor

### CSS Box Model
- **Margin** separates each card from the next
- **Padding** creates space inside the cards, table cells and inputs
- **Border** defines the cards, with a thick colored top border as an accent
- **Border-radius** gives rounded corners to cards, inputs and buttons

The page heading, the Add Expense form and the Expense Table are each displayed as a separate card.

### Advanced selectors still used
Descendant (`#expense-list td`), direct child (`.expense-form > input`), negation (`input:not([type="date"])`), position (`tbody tr:nth-child(even)`) and focus (`input:focus`).