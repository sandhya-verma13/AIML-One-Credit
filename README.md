# Sandhya Verma M - Portfolio

A modern and responsive personal portfolio website built using HTML, CSS, and JavaScript.

## Run Locally in VS Code

1. Open the `portfolio` folder in VS Code.
2. Install the **Live Server** extension (optional but recommended).
3. Right-click `index.html` and choose **Open with Live Server**.
4. Or open `index.html` directly in any modern browser.

## Customize

- Replace `assets/Sandhya_Verma_Resume.pdf` with your real resume PDF.
- Update project details or styles in `index.html` and `css/styles.css`.

------------------------------------------------------------------------------


# Portfolio Site Documentation

## 1. Project Overview
This project is a personal portfolio website built using HTML, CSS, and JavaScript.  
It showcases profile information, skills, projects, and contact details in a responsive and animated user interface.

## 2. Key Features
- Responsive layout for desktop, tablet, and mobile
- Smooth page-load animations
- Scroll-based reveal animations
- Interactive hover effects on buttons/cards
- Clean section-based single-page structure
- Lightweight implementation with no heavy framework dependency

## 3. Tech Stack
- HTML5
- CSS3
- JavaScript (Vanilla JS)

## 4. Project Structure
```text
portfolio/
  index.html
  README.md
  assets/
  css/
    styles.css
  js/
    script.js
  docs/                      (optional; for extended docs/testcases)
    documentation-test-cases.md
```

## 5. File Responsibilities
- `index.html`  
  Contains the website structure (sections, navigation, content blocks).

- `css/styles.css`  
  Contains layout, typography, colors, responsive breakpoints, and animation styles.

- `js/script.js`  
  Handles interactive behavior such as scroll animations, reveal triggers, and UI effects.

- `assets/`  
  Stores static files such as images, icons, PDFs, and other media.

## 6. How to Run the Project
### Option 1: Direct Open
1. Open the portfolio folder.
2. Double-click `index.html`.
3. The site opens in your default browser.

### Option 2: VS Code Live Server (Recommended)
1. Open the project in VS Code.
2. Install the **Live Server** extension (if not installed).
3. Right-click `index.html` and choose **Open with Live Server**.
4. The site runs on a local development URL.

## 7. Animation Details
The UI includes meaningful animations:
- **Load Animation:** Key elements appear with fade/slide effects when page loads.
- **Scroll Reveal:** Sections animate into view when entering the viewport.
- **Hover Motion:** Cards/buttons provide subtle feedback (lift, glow, transition).

Performance and accessibility considerations:
- Uses `transform` and `opacity` for smoother animations.
- Supports reduced motion behavior (`prefers-reduced-motion`) when configured.

## 8. Responsive Design
The site is optimized for:
- Desktop screens
- Tablet screens
- Mobile screens

Responsive behavior is controlled through CSS media queries in `styles.css`.

## 9. Customization Guide
### Update Personal Content
- Edit headings, intro text, project descriptions, and contact details in `index.html`.

### Change Colors/Theme
- Update color variables or color rules in `css/styles.css`.

### Adjust Animation Speed
- Modify transition/animation durations in `css/styles.css`.
- Adjust animation trigger logic in `js/script.js` if needed.

### Add New Section
1. Add section markup in `index.html`.
2. Style it in `css/styles.css`.
3. Add any behavior in `js/script.js`.

## 10. Testing Guidance
Basic checks after changes:
1. Page loads without console errors.
2. Navigation links work correctly.
3. Animations are smooth and not jarring.
4. Layout remains consistent on desktop/tablet/mobile.
5. Interactive elements (buttons/links) function correctly.

If available, use your testcase file for formal checks:
- `documentation-testcases.txt`
- `site-testcases.txt`

## 11. Troubleshooting
### Styles not applying
- Verify `css/styles.css` path in `index.html`.

### JavaScript not working
- Verify `js/script.js` path in `index.html`.
- Check browser console for errors.

### Animations not visible
- Ensure animation classes and JS selectors match actual HTML elements.
- Check if reduced motion setting is disabling effects.

### Assets not loading
- Verify file names and paths inside `assets/`.

## 12. Future Improvements
- Add dark/light theme toggle
- Add project filtering/search
- Add contact form with validation
- Improve accessibility with ARIA enhancements
- Add CI checks for HTML/CSS/JS quality

## 13. Author
Portfolio website created and maintained as part of Software Engineering practice/project work.