# High School Student Services Portal

A frontend-only school services portal built with HTML, CSS, Tailwind CSS utilities, and vanilla JavaScript. It provides responsive dashboard navigation and sample forms for students, academic staff, and alumni.

## Features

- Responsive dashboard with animated transitions and service cards
- Student registration form for Grades 9–12
- Grade results request form
- Academic profile and records request form
- Alumni request form
- Document upload interface
- About and contact pages
- Mobile and desktop navigation

## Run locally

No package installation or build step is required.

1. Open the project folder.
2. Open `fag.html` in a browser, or use VS Code's **Live Server** extension and choose **Open with Live Server**.
3. Use the **Services** menu or dashboard cards to navigate between pages.

The page loads Tailwind CSS from its CDN and Font Awesome icons from cdnjs, so an internet connection is needed for those assets. The portal's custom styles and JavaScript are in `fag.css` and `fag.js`.

## Project files

- `fag.html` — page structure, navigation, and forms
- `fag.css` — responsive layout, visual styling, and animations
- `fag.js` — page navigation, menu behavior, and upload filename display

## Form handling

The forms are frontend examples and currently submit to `/submit`. A backend endpoint must be implemented and configured to store or process submitted data. Until then, the forms should be treated as interface demonstrations rather than a working registration or records system.
