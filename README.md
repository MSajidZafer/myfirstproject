# ThreadCraft - Sustainable Fashion Landing Page

A modern, responsive landing page for ThreadCraft, a sustainable cloth brand. Built with semantic HTML, CSS best practices, and vanilla JavaScript.

## Project Structure

```
threadcraft/
├── index.html           # Main HTML file with semantic structure
├── css/
│   └── styles.css       # Responsive CSS with mobile-first approach
├── js/
│   └── main.js          # JavaScript for interactivity
└── README.md            # This file
```

## Features Implemented

### ✓ HTML Best Practices
- Semantic markup (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- Proper heading hierarchy (single `<h1>`)
- Accessible form inputs with labels and ARIA attributes
- Open Graph meta tags for social sharing
- Viewport meta tag for responsive behavior

### ✓ CSS Best Practices
- **Mobile-first design** - styles for mobile first, then enhanced for larger screens
- **CSS Variables** - centralized color and spacing management
- **Flexbox & Grid** - modern layout techniques
- **GPU-accelerated animations** - using `transform` and `opacity`
- **Responsive typography** - `clamp()` for fluid font sizes
- **Organized structure** - logical grouping of styles with comments

### ✓ Accessibility
- Semantic HTML for screen readers
- Focus states for keyboard navigation
- Touch-friendly button sizes (44×44px minimum on mobile)
- Color contrast meets WCAG AA standards
- Keyboard navigation support

### ✓ Performance
- Images from Unsplash (CDN-optimized)
- Lazy loading support for images
- Minimal CSS without unnecessary rules
- No heavy dependencies or third-party scripts

### ✓ JavaScript Features
- Shopping cart with localStorage persistence
- Newsletter form validation and submission
- Smooth scroll navigation
- Toast notifications
- Keyboard accessibility (Alt+Home to top)

## How to Use

### 1. Open in Browser
Simply open `index.html` in your web browser. No build tools or server required.

### 2. Local Development (Optional)
For live reload during development:
```bash
# Using Python 3
python -m http.server 8000

# Or using Node.js (if installed)
npx http-server
```
Then navigate to `http://localhost:8000`

## Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

All layouts adapt fluidly between these breakpoints using CSS Grid, Flexbox, and media queries.

## Customization Guide

### Change Colors
Edit CSS variables in `css/styles.css`:
```css
:root {
    --primary: #2c3e50;      /* Main brand color */
    --secondary: #e74c3c;    /* Accent/CTA color */
    --accent: #27ae60;       /* Hover/success color */
}
```

### Replace Images
Update Unsplash URLs in `index.html`:
```html
<img src="https://images.unsplash.com/photo-ID?w=500&q=80" alt="Description">
```
Browse [unsplash.com](https://unsplash.com) for alternatives.

### Update Text Content
Edit headlines, descriptions, and links directly in `index.html`.

### Add More Collections
Duplicate a `.collection-card` block in the collections section and update the image, title, and description.

## Best Practices Applied

1. **Semantic Markup** - Meaningful HTML structure for both humans and machines
2. **Mobile-First CSS** - Optimized for mobile, scales up gracefully
3. **Performance** - Minimal dependencies, optimized images, efficient animations
4. **Accessibility** - WCAG compliant with keyboard navigation support
5. **User Experience** - Smooth animations, clear CTAs, responsive feedback
6. **Maintainability** - Well-organized code with clear comments and logical structure

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This is a demonstration project for educational purposes.

## Next Steps

- Add actual e-commerce functionality with a backend
- Implement product filtering in collections
- Add customer reviews section
- Set up email subscription backend
- Integrate payment processing (Stripe, PayPal)
- Add blog/content section
