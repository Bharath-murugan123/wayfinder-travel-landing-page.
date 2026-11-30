# Wayfinder - Responsive Travel Discovery and Booking Landing Page

A fully responsive, frontend-only travel landing page built with **HTML5, CSS3 and vanilla JavaScript**. No frameworks, no build step.

## Features
- Sticky navbar that changes style on scroll, with a mobile hamburger menu
- Active nav link that follows the section in view
- Hero with a 4-field search form (destination, date, travelers, category) and validation
- Destination grid with All / India / International filters
- Search and category buttons that filter the same grid
- Package cards with star ratings, duration, price and modals
- Travel-style category cards, "why choose us" section, offers banner
- Testimonials and a newsletter form with regex email validation
- Accessible modal (Esc to close, focus returns), back-to-top button, scroll-reveal animations
- Respects `prefers-reduced-motion`

## Project structure
```
wayfinder/
├── index.html     page structure (10 sections)
├── style.css      design tokens, layout, responsive rules
├── script.js      data, rendering, filtering, validation, modal
├── assets/
│   ├── images/    put your own photos here (optional)
│   └── icons/     put your own icons here (optional)
├── screenshots/   add your own screenshots for the README
└── README.md
```

## Run it
1. Unzip the folder.
2. Double-click `index.html`, or open the folder in VS Code and use the Live Server extension.

## Customize (make it yours)
- **Brand name, colors, fonts:** change the `:root` variables at the top of `style.css`.
- **Destinations and packages:** edit the `destinations` and `packages` arrays at the top of `script.js`.
- **Real photos:** the cards use CSS gradients so the project runs with no downloads. To use photos, add a file to `assets/images/` and set `background-image: url(...)` on the matching `.g-*` class.
- **Deploy:** push to GitHub and enable GitHub Pages, or drag the folder into Netlify.

## Notes
This is a portfolio demo. Booking, login and newsletter actions are simulated; nothing is sent to a server.
Testimonials are placeholder text.
