# Internship Tracker

A small web app for keeping internship applications in one place. I built it as a learning project while studying International Business and Logistics, because a spreadsheet was getting messy.

The public version uses demo data only. The companies and dates in the app are made up examples, not real applications.

## What it does

- Add, edit and delete applications
- Fields for company, role, location, deadline, applied date, status, salary and notes
- Statuses: To prepare, Applied, Interview, Offer, Rejected, Skipped
- Search by company or role
- Filter by status
- Simple stats at the top: total, applied, interviews and offers
- Export the list to a CSV file
- Data is saved in the browser with localStorage, so changes stay after a refresh on the same device

## Tech

- HTML for the page structure
- CSS for styling, with a purple colour theme
- Vanilla JavaScript for the app logic, no frameworks and no build step

I kept the code simple on purpose. The main parts in app.js are loading and saving data, rendering the list, handling the form, and filtering. That makes it easier for me to read, change and explain.

## How to run

Open index.html in a browser. That is it.

If you want a local server instead:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Notes

This is a personal learning project, not a finished product. Ideas for later: sorting by deadline, a reminder for deadlines that are close, and importing a CSV file.

Your data never leaves your browser. There is no backend and no account.
