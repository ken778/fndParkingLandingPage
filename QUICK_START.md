# Quick Start Guide

## Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Navigate to `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The optimized files will be in the `dist` folder, ready to deploy to any static hosting service.

## Key Files to Customize

### 1. App Store Links
**File:** `src/App.jsx` (lines ~150-160)

Replace button handlers with actual links:
```jsx
onClick={() => window.open('YOUR_APP_STORE_URL', '_blank')}
```

### 2. Screenshots
**File:** `src/App.jsx` (lines ~41-47)

Add your actual screenshot images:
1. Create `public/images/` folder
2. Add screenshot files
3. Update the screenshots array with image paths

### 3. Colors
**File:** `src/index.css` (lines ~10-17)

Update CSS variables to match your brand:
```css
--primary-blue: #4285F4;
--secondary-green: #4CAF50;
--accent-orange: #FF9800;
```

### 4. Content
**File:** `src/App.jsx`

- **Hero Section:** Lines ~150-170
- **Testimonials:** Lines ~49-75
- **Statistics:** Lines ~200-220
- **FAQ:** Lines ~90-120

## Adding Real Images

1. Create folder: `public/images/`
2. Add your images (screenshots, avatars, etc.)
3. Reference in code: `src="/images/your-image.jpg"`

## Next Steps

- Replace placeholder content with real app information
- Add actual App Store and Google Play links
- Add real user testimonials and photos
- Update statistics with actual data
- Add Google Analytics (see README.md)
- Test on multiple devices and browsers

## Need Help?

See `README.md` for detailed documentation on customization and features.
