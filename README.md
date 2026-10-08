# Personal Budget & Expense Tracker

A static budget tracker website built with HTML and CSS. It is the foundation of a project that will gain real functionality with JavaScript in later weeks.

## Files

- `index.html` - the page structure
- `style.css` - all styling
- `logo.svg` - the logo image shown next to the heading
- `README.md` - this file

## What I built and what each part does

- **Header**: a logo (`<img>` with src, alt and width) and the main heading with a short description.
- **How to use this tracker**: a collapsible `<details>`/`<summary>` section explaining how to use the form.
- **Add Expense form**: a `<form>` with inputs for name, amount and date, a `<select>` dropdown for category (Food, Transport, Rent, Entertainment, Other), and an "Add Expense" `<button type="button">`. The button does nothing yet; it will work in Week 7. Every input has an id for use with JavaScript later.
- **Your Expenses table**: a table using `<thead>`, `<tbody>`, `<tr>`, `<th>` and `<td>` with 5 rows of sample data.
- **Budgeting Tip Video**: a YouTube video embedded with `<iframe>`.

## CSS techniques used

- `border-collapse: collapse`, cell padding and a colored header row on the table
- Alternating row colors with `tbody tr:nth-child(even)`
- Row hover effect with `tbody tr:hover`
- `cursor: pointer` on the button and summary
- Advanced selectors: descendant (`#expense-list td`), direct child (`.expense-form > input`), negation (`input:not([type="date"])`) and focus (`input:focus`)