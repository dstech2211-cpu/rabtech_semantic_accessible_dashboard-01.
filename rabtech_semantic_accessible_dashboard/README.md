# RabTech – Semantic HTML5 & Accessible Component Architecture

A static, multi-page enterprise dashboard prototype prepared for RabTech Academy internship Task 03.

## Features
- Semantic HTML5 landmarks: `header`, `nav`, `aside`, `main`, `section`, `article`, `footer`.
- Four pages: Overview, Tasks, Users and Reports.
- Keyboard skip link, visible focus, accessible names and semantic data tables.
- Accessible native dialog with focus handling, Escape support and client-side validation.
- Mobile navigation, responsive layout and reduced-motion support.
- No build tools or external dependencies required.

## Project structure
```text
rabtech_semantic_accessible_dashboard/
├── index.html
├── README.md
├── assets/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── app.js
└── pages/
    ├── tasks.html
    ├── users.html
    └── reports.html
```

## Run locally
1. Extract the ZIP file.
2. Open the folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Test all navigation links, keyboard navigation and the Add task dialog.

## Validation checklist
- Run each HTML page through the W3C HTML Checker: https://validator.w3.org/nu/
- Test keyboard-only operation (Tab, Shift+Tab, Enter, Space, Escape).
- Check page zoom at 200% and mobile viewport widths.
- Test with a screen reader where available.
- Automated validation is not a guarantee of WCAG conformance; manual accessibility testing is also required.

## Important implementation notes
- The task form is a front-end demonstration. It does not connect to a database or save tasks permanently.
- Dashboard statistics and team records are sample data and must be replaced with verified project data before production use.
- The project demonstrates accessibility practices; do not claim formal WCAG certification.

## Deployment
Publish the extracted project to a public GitHub repository. For GitHub Pages, set the deployment source to the `main` branch and `/ (root)`. The public proof URL will be:
`https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY/`
