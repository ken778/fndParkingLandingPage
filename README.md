# fndParking Landing Page

A modern, responsive landing page for the fndParking mobile app - helping drivers find available parking spots in real-time.

## Features

- ✅ Fully responsive design (mobile-first)
- ✅ Modern UI with smooth animations
- ✅ SEO optimized with proper meta tags
- ✅ Accessibility compliant (WCAG 2.1 AA)
- ✅ Fast loading performance
- ✅ Interactive carousel for app screenshots
- ✅ FAQ accordion section
- ✅ Smooth scroll animations
- ✅ Mobile-friendly navigation

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **React Icons** - Icon library
- **CSS3** - Custom styling with animations

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
fndParking Landing page/
├── index.html          # Main HTML file
├── package.json        # Dependencies and scripts
├── vite.config.js     # Vite configuration
├── src/
│   ├── main.jsx       # React entry point
│   ├── App.jsx        # Main app component
│   ├── App.css        # Component styles
│   └── index.css      # Global styles
└── README.md          # This file
```

## Customization Guide

### Colors

The color palette is defined in CSS variables in `src/index.css`:

```css
:root {
  --primary-blue: #4285F4;    /* Main brand color */
  --secondary-green: #4CAF50; /* Success/availability */
  --accent-orange: #FF9800;   /* Alerts/action */
  --dark-gray: #333;          /* Text color */
  --light-gray: #F5F5F5;      /* Background */
}
```

To change colors, update these variables and they will apply throughout the site.

### Typography

Fonts are loaded from Google Fonts in `index.html`:
- **Headings**: Montserrat, Inter
- **Body**: Open Sans, Roboto

To change fonts:
1. Update the Google Fonts link in `index.html`
2. Update the CSS variables in `src/index.css`:
```css
--font-heading: 'YourFont', sans-serif;
--font-body: 'YourFont', sans-serif;
```

### Content Updates

#### Hero Section
Edit the hero content in `src/App.jsx` around line 50-70:
- App name: `fndParking`
- Tagline: `"Find Parking in Seconds, Not Minutes"`
- Subheadline: `"Real-time parking availability powered by community"`

#### App Store Links
Replace the button click handlers with actual links:
```jsx
<button 
  className="btn-app-store" 
  onClick={() => window.open('YOUR_APP_STORE_LINK', '_blank')}
>
```

#### Screenshots
Replace placeholder screenshots in the carousel (around line 30-40 in `App.jsx`):
1. Add your actual screenshot images to a `public/images/` folder
2. Update the `screenshots` array to include image paths:
```jsx
const screenshots = [
  { 
    id: 1, 
    title: 'Map View', 
    description: 'See available parking spots in real-time',
    image: '/images/screenshot1.png'
  },
  // ...
]
```
3. Update the carousel slide to display images:
```jsx
<img src={screenshot.image} alt={screenshot.title} />
```

#### Testimonials
Update testimonials array (around line 60-80 in `App.jsx`):
- Replace emoji avatars with actual user photos
- Update names, roles, and testimonial text
- Adjust ratings if needed

#### Statistics
Update statistics in the stats section (around line 200 in `App.jsx`):
- Modify the numbers and labels to match your actual data

#### FAQ
Update the FAQ array (around line 90-120 in `App.jsx`):
- Add, remove, or modify questions and answers

### Adding Google Analytics

1. Add the Google Analytics script to `index.html` before the closing `</head>` tag:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

2. Replace `GA_MEASUREMENT_ID` with your actual Google Analytics ID.

### Adding Real Images

1. Create a `public/images/` folder
2. Add your images:
   - App screenshots
   - Hero phone mockup
   - User avatars
   - Background images
3. Reference them in your components:
```jsx
<img src="/images/your-image.jpg" alt="Description" />
```

### Performance Optimization

- Images: Use WebP format and optimize file sizes
- Lazy loading: Add `loading="lazy"` to images below the fold
- Code splitting: Consider React.lazy() for large components
- Fonts: Use `font-display: swap` in CSS for faster rendering

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility Features

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators
- Screen reader friendly
- Reduced motion support

## SEO Features

- Semantic HTML5 elements
- Meta tags for description and keywords
- Open Graph tags for social sharing
- Proper heading hierarchy
- Alt text for images (add when using real images)

## License

This project is created for fndParking. All rights reserved.

## Support

For questions or issues, please contact the development team.
