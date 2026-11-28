# PTU Smart CGPA Calculator

A responsive, browser-based SGPA/CGPA calculator for the **B.Tech. Computer Science and Engineering curriculum (2024–25) at Puducherry Technological University**.

## What's included

- Shared, preloaded CSE subject catalogue for Semesters I–VIII.
- Course codes, names, categories and credits taken from the supplied CSE curriculum.
- PTU NEP 2024 letter-grade scale (O, A+, A, B+, B, C, F, Ab, W).
- Semester-wise SGPA and cumulative CGPA.
- Elective selection for Semester IV and Professional Electives I–III.
- Semester-wise Ancillary Stream courses (Semesters IV–VII).
- Honours (HNC) courses from Semester IV to the Semester VIII seminar.
- Local browser storage for each student's grades; visitors do not see one another's grades.
- Print-friendly report and responsive desktop/mobile layout.
- No server, account, database or build step required.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For local development, you may also run a static server from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy with GitHub Pages

1. Create a public GitHub repository.
2. Upload all project files to the repository root.
3. Open **Settings → Pages**.
4. Select **Deploy from a branch**, branch `main`, folder `/(root)`, then Save.

## Calculation method

PTU NEP Regulations 2024, Clause 18 and Table 10 specify:

| Letter grade | Grade point | Marks range |
|---|---:|---:|
| O | 10 | 91–100 |
| A+ | 9 | 81–90 |
| A | 8 | 71–80 |
| B+ | 7 | 61–70 |
| B | 6 | 56–60 |
| C | 5 | 50–55 |
| F | 0 | Below 50 |
| Ab | 0 | Absent |
| W | 0 | Withdrawal |

`SGPA = Σ(Course credits × Grade point) / Σ(Course credits)`

`CGPA = Σ(Course credits × Grade point across semesters) / Σ(Course credits across semesters)`

The result is displayed to two decimal places. In accordance with Clause 18.2, withdrawn courses are excluded from the denominator. Absent and failed courses contribute zero grade points while their credits remain included. CGPA-to-percentage conversion follows the regulation's stated formula: `CGPA × 10`.

## Subject catalogue source and important scope note

The built-in catalogue is transcribed from the uploaded **PTU B.Tech. (Computer Science and Engineering) Curriculum and Syllabi, effective from academic year 2024–25**:

- Pages 4–7: main curriculum course codes, titles and credits for Semesters I–VIII.
- Pages 5–7: semester-wise Ancillary Stream and Honours (HNC) courses.
- Page 8: Professional Elective I, II and III choices and the Smart Real-Time Computing ancillary stream list.
- Pages 163–169: syllabi for the CSE interdisciplinary ancillary stream courses.

The CSE curriculum cover states that it is **subject to approval of the Fifth Academic Council meeting**. Confirm that this is the approved curriculum applicable to your batch before relying on the catalogue. The generic first-year curriculum was used as a cross-reference; the CSE-specific curriculum was used for the CSE subject list.

Semester IV lists Foreign Language / Design Thinking as a 2-credit alternative; choose the one you took. Semesters V–VII each contain one 4-credit Professional Elective slot; choose the course actually taken. Ancillary Stream courses are included in the regular SGPA/CGPA calculation as prescribed curriculum courses. HNC (Honours) courses are available for grade entry but are excluded from the regular CGPA calculation as additional courses; PTU has a separate rule for students who complete the Honours requirements. The ancillary stream courses shown are the CSE interdisciplinary Smart Real-Time Computing stream listed in the supplied curriculum. Note: the main semester tables label Ancillary Stream Courses 1–4 across Semesters IV–VII, while the detailed syllabus pages identify both MTUI105 and EEUI105 as Semester IV; verify the exact allotted course and semester with your department before relying on this mapping.

## Data privacy

The subject catalogue is bundled in `curriculum.js`, so every visitor receives the same course list. Grades and elective choices are saved in that visitor's own browser using `localStorage`. No grades are uploaded to a server or shared between visitors. Clearing browser site data removes the locally saved grades.

## Project files

- `index.html` — page structure
- `styles.css` — responsive visual design
- `curriculum.js` — shared PTU CSE course catalogue and grade scale
- `app.js` — grade entry, local persistence and calculations
- `README.md` — documentation
- `LICENSE` — MIT License

## Disclaimer

This is an independent student project, not an official PTU service. Always verify your course registration, credits, grade card and applicable regulations with PTU. The catalogue is based on the supplied 2024–25 documents and may not represent later revisions or another branch/regulation.
