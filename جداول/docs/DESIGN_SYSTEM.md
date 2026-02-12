# Design System - خبرتك (Khebratek)

## Philosophy
**Minimal Luxury**: Clean, spacious, premium feel with subtle interactions and excellent typography.

---

## Colors

### Primary Palette
```css
Primary 50:  #f0f9ff  /* Lightest background */
Primary 100: #e0f2fe
Primary 200: #bae6fd
Primary 300: #7dd3fc
Primary 400: #38bdf8
Primary 500: #0ea5e9  /* Main brand color */
Primary 600: #0284c7  /* Hover states */
Primary 700: #0369a1
Primary 800: #075985
Primary 900: #0c4a6e  /* Darkest */
```

### Neutral Palette
```css
Neutral 50:  #fafafa  /* Page backgrounds */
Neutral 100: #f5f5f5
Neutral 200: #e5e5e5  /* Borders */
Neutral 300: #d4d4d4
Neutral 400: #a3a3a3
Neutral 500: #737373
Neutral 600: #525252  /* Secondary text */
Neutral 700: #404040
Neutral 800: #262626  /* Primary text */
Neutral 900: #171717
```

### Semantic Colors
```css
Success: #10b981 (Green)
Warning: #f59e0b (Amber)
Error: #ef4444 (Red)
Info: #3b82f6 (Blue)
```

---

## Typography

### Font Families
- **English**: Inter (Google Fonts)
- **Arabic**: Cairo (Google Fonts)
- **Fallback**: System UI fonts

### Font Scale
```css
/* Headings */
h1: 3rem (48px) / 1.2 / 700
h2: 2.25rem (36px) / 1.3 / 700
h3: 1.875rem (30px) / 1.4 / 600
h4: 1.5rem (24px) / 1.5 / 600
h5: 1.25rem (20px) / 1.5 / 600
h6: 1.125rem (18px) / 1.5 / 600

/* Body */
body: 1rem (16px) / 1.6 / 400
small: 0.875rem (14px) / 1.5 / 400
tiny: 0.75rem (12px) / 1.4 / 400

/* Special */
display: 4rem (64px) / 1.1 / 700  /* Hero titles */
```

### Font Weights
- Light: 300
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700

---

## Spacing

### Scale (8px base)
```css
0:   0px
1:   0.25rem (4px)
2:   0.5rem (8px)
3:   0.75rem (12px)
4:   1rem (16px)
5:   1.25rem (20px)
6:   1.5rem (24px)
8:   2rem (32px)
10:  2.5rem (40px)
12:  3rem (48px)
16:  4rem (64px)
20:  5rem (80px)
24:  6rem (96px)
```

### Usage
- **Component padding**: 4-6 (16-24px)
- **Section spacing**: 12-20 (48-80px)
- **Card gaps**: 4-6 (16-24px)
- **Form spacing**: 6 (24px)

---

## Components

### Buttons

#### Primary Button
```tsx
className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl"
```

#### Secondary Button
```tsx
className="px-8 py-4 bg-white hover:bg-neutral-50 text-primary-600 font-semibold rounded-xl transition-all border-2 border-primary-600"
```

#### Ghost Button
```tsx
className="px-6 py-2 text-neutral-700 hover:bg-neutral-100 rounded-lg transition-colors"
```

### Cards

#### Default Card
```tsx
className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-6 hover:shadow-lg transition-all"
```

#### Elevated Card
```tsx
className="bg-white rounded-2xl shadow-lg border border-neutral-200 p-8"
```

### Inputs

#### Text Input
```tsx
className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
```

#### Textarea
```tsx
className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
```

#### Select
```tsx
className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
```

### Badges/Tags

#### Primary Tag
```tsx
className="px-4 py-2 bg-primary-50 text-primary-700 rounded-lg font-medium"
```

#### Neutral Tag
```tsx
className="px-3 py-1 bg-neutral-100 text-neutral-700 text-sm rounded-lg"
```

### Status Badges

#### Open/Active
```tsx
className="px-4 py-2 bg-green-100 text-green-700 rounded-lg font-medium"
```

#### Closed/Inactive
```tsx
className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-lg font-medium"
```

---

## Layout

### Container
```tsx
className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
```

### Grid
- **2 columns**: `grid-cols-1 md:grid-cols-2`
- **3 columns**: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- **4 columns**: `grid-cols-2 md:grid-cols-4`

### Spacing Between Sections
```tsx
className="py-20"  // Vertical padding for sections
```

---

## Animations

### Transitions
```css
/* Smooth transitions */
transition-all duration-300 ease-in-out

/* Hover effects */
hover:scale-105
hover:-translate-y-0.5
hover:shadow-lg
```

### Keyframes
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}
```

### Loading States
- **Skeleton**: Shimmer animation on gray background
- **Spinner**: Rotating icon (Loader2 from lucide-react)

---

## RTL Support

### Direction
- Arabic: `dir="rtl"`
- English: `dir="ltr"`

### Spacing Adjustments
```tsx
// Use logical properties
className="ms-2"  // margin-start (right in RTL, left in LTR)
className="me-2"  // margin-end (left in RTL, right in LTR)
className="ps-4"  // padding-start
className="pe-4"  // padding-end

// Or use space-x with rtl:space-x-reverse
className="space-x-4 rtl:space-x-reverse"
```

### Icons
- Flip icons horizontally in RTL when needed
- Use `rtl:rotate-180` for directional icons

---

## Responsive Breakpoints

```css
sm: 640px   /* Small devices */
md: 768px   /* Tablets */
lg: 1024px  /* Desktops */
xl: 1280px  /* Large desktops */
2xl: 1536px /* Extra large */
```

### Mobile-First Approach
- Base styles for mobile
- Use `md:`, `lg:` prefixes for larger screens

---

## Accessibility

### Focus States
```css
focus:outline-none
focus:ring-2
focus:ring-primary-500
focus:ring-offset-2
```

### ARIA Labels
- All interactive elements have proper labels
- Form inputs have associated labels
- Buttons have descriptive text

### Color Contrast
- Text on backgrounds meets WCAG AA standards
- Primary text: Neutral-900 on Neutral-50
- Secondary text: Neutral-600 on white

---

## Micro-interactions

### Hover Effects
- Buttons: Slight scale and shadow increase
- Cards: Border color change and shadow increase
- Links: Color transition

### Click Feedback
- Active states with slight scale down
- Ripple effect on buttons (optional)

### Loading States
- Skeleton screens for content loading
- Spinner for actions
- Progress indicators for forms

---

## Shadows

```css
shadow-sm:  0 1px 2px 0 rgba(0, 0, 0, 0.05)
shadow:     0 1px 3px 0 rgba(0, 0, 0, 0.1)
shadow-md:  0 4px 6px -1px rgba(0, 0, 0, 0.1)
shadow-lg:  0 10px 15px -3px rgba(0, 0, 0, 0.1)
shadow-xl:  0 20px 25px -5px rgba(0, 0, 0, 0.1)
```

---

## Border Radius

```css
rounded:     0.25rem (4px)
rounded-lg:  0.5rem (8px)
rounded-xl:  0.75rem (12px)
rounded-2xl: 1rem (16px)
rounded-full: 9999px
```

---

## Z-Index Scale

```css
z-0:    0
z-10:   10   /* Dropdowns */
z-20:   20   /* Sticky headers */
z-30:   30   /* Overlays */
z-40:   40   /* Modals */
z-50:   50   /* Popovers */
```

