# PTU Campus — Multi-Department CGPA Calculator

A browser-based SGPA/CGPA calculator for Puducherry Technological University B.Tech students. Students enter their name, register number and department; the app then loads the department curriculum and lets them enter letter grades semester by semester.

## Included departments

- Computer Science and Engineering (CSE)
- Mechanical Engineering (ME)
- Mechatronics (MT)
- Information Technology (IT)
- Electronics and Instrumentation Engineering (EIE)
- Electronics and Communication Engineering (ECE)
- Electrical and Electronics Engineering (EEE)
- Civil Engineering (CE)
- Chemical Engineering (CHE)

## Run locally

1. Extract the ZIP file.
2. Open `index.html` in Chrome, Edge or Firefox.
3. Enter student name, register number and department.
4. Select grades for the courses in each semester. SGPA and CGPA update automatically.
5. Use **Export report** to print or save a PDF from the browser.

No server, database, build tools or package installation is required. Student details and grades are saved in the browser's `localStorage` on that device. Clearing browser site data will clear the saved information.

## Calculation

`SGPA / CGPA = Σ (course credits × grade points) ÷ Σ counted course credits`

The grade scale is based on the PTU NEP 2024 grade table included in the CSE project data. `W` courses are excluded from the denominator; `HNC` courses are displayed but excluded from the regular CGPA. Ancillary (`ANC` / `ASC`) courses are counted when present in the semester course table.

## Curriculum sources and limitations

The CSE data is retained from the supplied PTU CSE calculator project. The other eight department catalogues are transcribed from the uploaded 2024–25 department curriculum PDFs. The app is a student utility, not an official PTU service. Some source tables contain wrapped course titles, elective placeholders or department-specific ancillary/honours entries; students should verify their exact course list, credits and elective allocation against their department's approved curriculum and grade card. A blank or generic elective entry should be checked with the department before use.

The app does not connect to PTU, retrieve marks, authenticate register numbers, or submit grades anywhere.

## Files

- `index.html` — student profile and dashboard
- `styles.css` — responsive colourful interface
- `app.js` — profile, local storage, grade entry and GPA calculations
- `curriculum.js` — department curriculum catalogue and grade scale
