# Tidy Ted's Dog Grooming - Landing Page

A distinctive, character-rich landing page with a **vintage editorial + neubrutalist** aesthetic. Built with Vite, React, and Tailwind CSS.

## 🎨 Design Philosophy

This isn't another generic AI-generated template. The design features:

- **Fraunces** display serif typography (dramatic, editorial)
- **Warm earthy palette** (cream, terracotta, sage, clay)
- **Heavy borders & playful rotations** (neubrutalist strength meets friendly vibes)
- **Custom SVG patterns** (paw prints, sketch underlines, paper texture)
- **Asymmetric layouts** (art-directed, not templated)

**See `DESIGN.md` for full design system documentation.**

## 🎨 Brand Colors

```css
cream:      #FFF8E8  /* Warm background */
warmBlack:  #1A1614  /* Rich brown-black */
terracotta: #D4735E  /* Coral-red accent */
sage:       #8B9D83  /* Muted olive */
butter:     #E6B115  /* Original gold */
clay:       #B8927D  /* Warm neutral */
```

## 🚀 Getting Started

### Development

Run the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:5173/`

### Production Build

Build for production:

```bash
npm run build
```

The optimized files will be generated in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 📱 Features

### Sections

1. **Hero Section** - Eye-catching introduction with company name, tagline, and prominent CTAs
2. **About Section** - Company story with value propositions (Safety, Experience, Love)
3. **Services & Prices** - Three pricing tiers with detailed features
4. **Testimonials** - Customer reviews with 5-star ratings
5. **Contact & Booking** - Contact information, hours, and booking form
6. **Footer** - Company info, links, and social media

### Design Features

- ✨ Smooth scroll animations with Intersection Observer
- 🎯 Micro-interactions and hover states
- 📱 Fully responsive (mobile, tablet, desktop)
- ♿ Accessible (semantic HTML, focus states, good contrast)
- 🎨 Clean, Apple-level polish with warm, approachable feel
- 🌟 Gold accent color for CTAs and highlights

### Technical Highlights

- **Vite** - Lightning-fast build tool
- **React 18** - Modern UI library
- **Tailwind CSS 3** - Utility-first CSS framework
- **Inter Font** - Professional, readable typography
- **Semantic HTML** - SEO-friendly structure
- **Smooth animations** - Fade-in on scroll, hover effects
- **Form handling** - Booking form with validation

## 🛠️ Tech Stack

- React 18
- Vite 7
- Tailwind CSS 3
- PostCSS & Autoprefixer
- Google Fonts (Fraunces, DM Sans)
- Custom SVG patterns & illustrations

## 📂 Project Structure

```
tidytedsdoggrooming/
├── src/
│   ├── App.jsx          # Main landing page component
│   ├── main.jsx         # React entry point
│   └── index.css        # Tailwind CSS + custom styles
├── public/              # Static assets
├── index.html           # HTML template
├── tailwind.config.js   # Tailwind configuration
├── postcss.config.js    # PostCSS configuration
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies and scripts
```

## 🎯 Key Components

### Hero Section
- Massive 9xl Fraunces display typography
- Sage background with organic blob gradients
- Dual CTAs with rotation + color reveal animations
- Scattered decorative paw prints
- Wave separator transition

### Pricing Cards
- Three-tier pricing with heavy black borders
- Featured package on butter background (scaled larger)
- Rotated "Most Popular" badge
- Cards rotate slightly on hover
- Bold display pricing in Fraunces

### Testimonials
- White cards with 4px black borders
- Default ±1° rotations, straighten on hover
- Large butter-colored stars
- Clean typography hierarchy

### Booking Form
- Heavy border treatment
- Terracotta focus states
- Warm clay background for hours card
- Organized contact information with icon badges

## 🎨 Animation & Interactions

- **Wiggle animation** - Paw prints gently rock (playful personality)
- **Slide-up reveals** - Sections fade in with upward motion (cubic-bezier easing)
- **Rotation hovers** - Cards tilt ±1-2°, straighten on hover (tactile feel)
- **Transform reveals** - CTA background slides up from below (terracotta)
- **Scale + rotate combo** - Buttons respond to interaction
- **Custom focus states** - Terracotta borders on form inputs

## 📝 Customization

### Updating Content

All content is in `src/App.jsx`. Simply edit the JSX to update:
- Company information
- Pricing and services
- Testimonials
- Contact details

### Changing Colors

Update the brand colors in `tailwind.config.js`:

```javascript
colors: {
  cream: '#FFF8E8',
  warmBlack: '#1A1614',
  terracotta: '#D4735E',
  sage: '#8B9D83',
  butter: '#E6B115',
  clay: '#B8927D',
},
```

### Typography

Fonts are loaded from Google Fonts in `index.html`:
- **Fraunces** - Display/headlines
- **DM Sans** - Body/UI text

To change fonts, update both the Google Fonts link and `tailwind.config.js`

### Adding Sections

The page uses a simple section-based structure. Add new sections by following the existing pattern in `App.jsx`.

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ♿ Accessibility

- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus visible states
- Sufficient color contrast
- Responsive text sizing

## 📄 License

This project is built for Tidy Ted's Dog Grooming.

---

Built with ❤️ using Vite, React, and Tailwind CSS
