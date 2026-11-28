# PTU Smart CGPA Calculator

A responsive, browser-based semester GPA and cumulative CGPA calculator. Subjects are configurable, data is saved locally in the browser, and the project can be hosted free using GitHub Pages.

## Features

- Add, rename, and delete semesters.
- Add, edit, and remove subjects in each semester.
- Configure subject name, optional subject code, credits, and grade.
- Automatic semester GPA (SGPA) calculation.
- Credit-weighted overall CGPA across all entered semesters.
- Dashboard showing credits, semesters, subjects, and average SGPA.
- Reusable subject library.
- Export a JSON backup; **Shift-click the download icon** in the header to import a backup.
- Print-friendly academic report (use the browser's Print to PDF option).
- Responsive layout for desktop, tablet, and mobile.
- No account, backend, or API key required.

## Run locally

### Option 1: Open directly
1. Download or clone this repository.
2. Open `index.html` in a modern browser.

### Option 2: Use a local server
If you have Python installed, open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy with GitHub Pages

1. Create a new repository on GitHub, for example `ptu-smart-cgpa-calculator`.
2. Upload all files in this folder to the repository's root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish the site. Your site URL will appear in the Pages section.

## Grade-point scale

The initial scale is a generic configurable 10-point example:

| Grade | Grade point |
|---|---:|
| O | 10 |
| A+ | 9 |
| A | 8 |
| B+ | 7 |
| B | 6 |
| C | 5 |
| P | 4 |
| F | 0 |
| NG | Not included until graded |

**Important:** This is not an official confirmation of Puducherry Technological University's current grading rules. PTU regulations may vary by curriculum, batch, programme, or academic year. Verify the applicable official regulations and update the grade-point mapping in `app.js` before using this for official academic decisions.

## Calculation method

For each semester:

`SGPA = Σ(Credits × Grade Points) / Σ(Credits of graded subjects)`

Overall CGPA in this app:

`CGPA = Σ(all graded Credits × Grade Points) / Σ(all graded Credits)`

Subjects with grade `NG` are excluded from the numerator and denominator until a grade is selected. Failed subjects with grade `F` are included with zero grade points and their credits are included. This is a general weighted calculation; confirm PTU's official rules for treatment of arrears, repeated courses, audit courses, and exclusions.

## Data and privacy

- All academic data is stored in the browser's `localStorage` on the device where you use the calculator.
- Data is not uploaded to a server by this project.
- Clearing browser site data may erase your saved entries. Export a backup periodically.
- Use the export icon to download a JSON backup. Shift-click that icon to import a backup.

## Project structure

```text
ptu-smart-cgpa-calculator/
├── index.html
├── styles.css
├── app.js
├── README.md
└── LICENSE
```

## Customisation

- Change the default grade scale in the `GRADE_SCALE` array near the top of `app.js`.
- Update the title, labels, and branding in `index.html`.
- Adjust colors, spacing, and responsive styles in `styles.css`.

## License

MIT. See [LICENSE](LICENSE).
