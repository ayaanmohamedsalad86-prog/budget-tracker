# SpendWise

SpendWise is a personal budgeting dashboard. Users set a monthly budget, add and delete expenses, and see spending totals, category cards and budget feedback update instantly on the page.

## Files

- `index.html` - page structure
- `style.css` - styling, responsive layout and dark theme
- `script.js` - application logic
- `README.md` - this file

## Improvements made this week

- Replaced prompts and console output with forms and buttons on the page
- Stored all expenses in an array instead of separate variables
- Category cards, summary numbers and the expense table are generated and updated by JavaScript
- Added a "Set Budget" form with a live status message
- Added the ability to add and delete expenses

## How conditionals are used

- `getBudgetStatus()` uses `if / else if / else` to choose feedback: no budget set, over budget (red), 90%+ used (warning), 70%+ used (warning), or on track (green)
- Form validation checks for an empty name or an invalid amount and shows an error message
- The table shows "No expenses yet" if the array is empty
- The card text uses a conditional so it says "1 expense" or "2 expenses" correctly

## How arrays are used to store data

- `expenses` is an array of objects, and each object is one record (`id`, `name`, `amount`, `category`, `date`)
- `categories` is an array of the six categories and their icons
- New expenses are added with `push()` and removed with `filter()`

## How loops process the data

- `for...of` loops add up the total spending and the total for each category
- A loop finds the top spending category
- Loops build one dashboard card per category and one table row per expense

## How the DOM is updated

`renderAll()` redraws the page from the data. It calls `renderStats()` (budget, spent, remaining, top category, status message), `renderCards()` and `renderTable()`. Elements are found with `getElementById`, created with `createElement`, and filled using `textContent` or `innerHTML`. `textContent` is used for anything the user types so it displays safely.

## How user interactions are handled through events

- `submit` listener on the budget form sets the budget
- `submit` listener on the expense form validates the input and adds a record
- `click` listener on the table body handles every Delete button (event delegation)
- `event.preventDefault()` stops forms from reloading the page

Flow: user action -> event listener -> update the array/variable -> `renderAll()` -> page updates.

## Challenges and how I resolved them

- Forms reloaded the page when submitted. I fixed it with `event.preventDefault()`.
- Delete buttons are created by JavaScript, so I could not attach listeners to them directly. I solved it with event delegation, one listener on the table body that checks which button was clicked.
- Input from `<input>` fields is text, so I converted it with `Number()` and validated it with `isNaN()`.