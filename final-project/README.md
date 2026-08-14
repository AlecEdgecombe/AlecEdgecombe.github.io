# Campus Connect Student Directory

Campus Connect is a responsive browser-based Student Directory application created with semantic HTML, Tailwind CSS, custom CSS, and vanilla TypeScript. Users can browse, search, filter, sort, add, and remove students. Student changes are saved in localStorage so they remain available after the browser is refreshed.

## Project Plan

The Student Directory Application allows users to browse, search, filter, add, sort, and remove students. Student information is stored in memory through a TypeScript repository class and saved in localStorage.

Each student has an ID, first name, last name, program, class year, email address, biography, and list of skills. GPA and photo URL are optional because some students may not provide that information. Students without a working photo receive an initials-based avatar.

The application contains a responsive directory grid, search control, program filter, sort control, live result statistics, add-student form, validation messages, and an empty-results state. The form uses separate Personal Information, Academic Information, and Profile Details fieldsets.

The site uses a clean white-and-green visual design. Cards display each student's photo, name, program, class year, biography, email address, skills, GPA, and a Delete button. The directory changes from one column on phones to two columns on tablets and three columns on larger screens.

## Rough Layout

- Green header with application name and introduction
- Search, program-filter, and sort controls
- Live “Showing X of Y students” result count
- Responsive student directory grid
- Add Student form
  - Personal Information
  - Academic Information
  - Profile Details
  - Save Student and Reset Form buttons
- Footer with project information

## Features

- Ten initial student records
- Responsive student-card grid
- Student-photo and initials-avatar support
- Live name and skill search
- Program filtering
- Combined search and filtering
- Student sorting
- Live visible-results counter
- Add-student form
- Form validation with written and visual errors
- Live biography character counter
- Dynamic skill suggestions
- Delete confirmation
- localStorage persistence
- Keyboard-accessible controls
- Visible focus states
- Reduced-motion support

## Required TypeScript Concepts

| Concept | File and location |
| --- | --- |
| `interface` | `src/types.ts` — `Student` interface |
| Union type | `src/types.ts` — `Program` and `ClassYear` |
| Class with access modifiers | `src/data.ts` — `StudentRepository`, private `students` array, public constructor and methods |
| Type assertions using `as` | `src/app.ts` — typed DOM lookups and Program/ClassYear select values; `src/render.ts` — directory, datalist, option, and output lookups |

## Required Web API Interfaces

| Interface | File and usage |
| --- | --- |
| `HTMLFormElement` | `src/app.ts` — `student-form` lookup, submit, and reset handling |
| `HTMLFieldSetElement` | `src/app.ts` — Personal, Academic, and Profile fieldset lookups |
| `HTMLLabelElement` | `src/app.ts` — first-name and last-name validation labels |
| `HTMLInputElement` | `src/app.ts` — name, email, GPA, skills, photo URL, and search controls |
| `HTMLSelectElement` | `src/app.ts` — Program, Class Year, filter, and sort controls |
| `HTMLTextAreaElement` | `src/app.ts` — student biography and live character counting |
| `HTMLButtonElement` | `src/app.ts` — Save, Reset, and delegated Delete button handling; `src/render.ts` — Delete button creation |
| `HTMLOutputElement` | `src/app.ts` — biography character counter; `src/render.ts` — visible result count |
| `HTMLDataListElement` | `src/render.ts` — dynamic skill suggestion container |
| `HTMLOptionElement` | `src/render.ts` — dynamically generated skill options |

## Project Structure

```text
ts-final-directory/
├── assets/
│   └── photos/
├── dist/
│   ├── app.js
│   ├── data.js
│   ├── render.js
│   └── types.js
├── src/
│   ├── app.ts
│   ├── data.ts
│   ├── render.ts
│   └── types.ts
├── index.html
├── styles.css
├── tsconfig.json
├── package.json
├── package-lock.json
└── README.md