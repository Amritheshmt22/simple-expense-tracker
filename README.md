# Expense Tracker

A small web app for jotting down daily expenses and watching the total. Runs entirely in the browser with plain HTML, CSS, and JavaScript. No libraries, no build step, no accounts.

## Features

- Add an expense with a name and an amount in rupees
- Validates input: empty names, missing or non-numeric amounts, zero or negative amounts, and unrealistic values are rejected with a clear message
- Running list of expenses with individual **Delete** buttons
- Live total at the bottom, formatted to two decimals
- Expenses are saved in the browser's local storage, so the list survives a page refresh
- Expense names are rendered as text, never as HTML
- Responsive layout for desktop and mobile

## How to Use

Open `index.html` in any modern browser. Type what you spent on and how much, press **Add**, and use **Delete** to remove an entry. The data stays on your own device.

## Files

- `index.html` - page structure
- `styles.css` - styling and responsive layout
- `script.js` - expense logic and local-storage persistence

## Running the Tests

`test-runner.html` is a small local test harness used during development. Open it in a browser and it runs functional checks (validation, adding, totals, deleting, persistence) and prints the results on the page. It is not needed to use the app.

## Note

Built with AI assistance as a daily frontend practice project.
