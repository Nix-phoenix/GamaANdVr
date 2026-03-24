# Tailwind CSS Styling Guide

## Overview
This project now uses **Tailwind CSS** as the primary styling approach. All component styles are centralized and easily maintainable.

## Configuration Files
- **tailwind.config.js** - Extended theme with custom colors, animations, and shadows
- **src/index.css** - Tailwind directives and reusable component utilities

## Available Tailwind Components

### Card Components
```tsx
className="card"              // Base card with shadow & border
className="card card-hover"   // Card with hover effects
className="dashboard-card"    // Full-featured dashboard card
```

### Dashboard Grid
```tsx
className="dashboard-grid"    // Responsive grid (1 col → 2 cols → 3 cols)
```

### Statistics Display
```tsx
className="stat-item"         // Container for stat
className="stat-number"       // Large stat number
className="stat-label"        // Stat label text
```

### Status Badges
```tsx
// Use these classes directly in JSX
className="status-badge status-badge-online"    // Green badge
className="status-badge status-badge-offline"   // Gray badge
```

### Information Rows
```tsx
className="info-row"          // Flex row between label-value
className="info-label"        // Left side label
className="info-value"        // Right side value (monospace)
```

### Player Items
```tsx
className="player-item player-item-connected"      // Green with left border
className="player-item player-item-disconnected"   // Red with left border
```

### Buttons
```tsx
className="btn-primary"       // Blue primary button
className="btn-secondary"     // Gray secondary button
```

## Color System (Custom Theme)

### Primary Blues (Main Brand)
- `bg-blue-50` - Lightest
- `bg-blue-600` - Main color
- `bg-blue-700` - Hover state
- `text-blue-900` - Darkest text

### Success (Green)
- `bg-green-50` - Light background
- `bg-green-100` - Light
- `text-green-800` - Dark text

### Danger (Red)
- `bg-red-50` - Light background
- `bg-red-100` - Light
- `text-red-800` - Dark text

### Neutral (Gray)
- `bg-gray-100` - Light background
- `bg-gray-200` - Medium
- `text-gray-600` - Medium text
- `text-gray-900` - Dark text

## Animations

### Available Animations
```css
animate-fade-in      /* Fade in with slide up */
animate-pulse-soft   /* Subtle pulse */
animate-slide-up     /* Smooth slide up */
```

## Shadows

### Card Shadows
```css
shadow-card         /* Standard card shadow */
shadow-card-hover   /* Elevated hover shadow */
```

## Responsive Design

All components are mobile-first and responsive:
```tsx
// Example: Hidden on mobile, shown on tablet+
className="hidden md:block"

// Example: Different grid on different sizes
className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
```

## Migration from CSS to Tailwind

### Before (Custom CSS)
```css
.card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
}
```

### After (Tailwind)
```tsx
className="bg-white rounded-lg shadow-card p-6"
// Or use predefined component:
className="card"
```

## Usage Examples

### Component Example
```tsx
export default function StatusCard() {
  return (
    <div className="dashboard-card">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-blue-900">Status</h3>
        <span className="status-badge status-badge-online">Online</span>
      </div>

      <div className="space-y-2">
        <div className="info-row">
          <span className="info-label">Device:</span>
          <span className="info-value">Meta Quest 3</span>
        </div>
        <div className="info-row">
          <span className="info-label">Signal:</span>
          <span className="info-value text-green-600">Strong</span>
        </div>
      </div>

      <button className="btn-primary w-full mt-4">Connect</button>
    </div>
  );
}
```

### Grid Layout Example
```tsx
<div className="dashboard-grid">
  <div className="card">Item 1</div>
  <div className="card">Item 2</div>
  <div className="card">Item 3</div>
</div>
```

## Common Tailwind Classes Cheat Sheet

### Spacing
- `p-4` = padding all sides
- `px-4` = horizontal padding
- `py-2` = vertical padding
- `mb-4` = margin bottom
- `gap-4` = gap between flex items

### Typography
- `text-sm`, `text-base`, `text-lg`, `text-2xl`
- `font-semibold`, `font-bold`
- `text-gray-600`, `text-blue-800`

### Flexbox
- `flex` = display flex
- `justify-between`, `justify-center`
- `items-center`, `items-start`
- `gap-4` = space between items

### Grid
- `grid` = display grid
- `grid-cols-1`, `grid-cols-2`, `grid-cols-3`
- `gap-6` = gap between items

### States
- `hover:bg-blue-700` = on hover
- `disabled:opacity-50` = when disabled
- `transition-colors` = smooth transition

## Best Practices

1. ✅ Use predefined components from `index.css` when available
2. ✅ Keep responsive classes (md:, lg:) close together
3. ✅ Use the color system consistently
4. ✅ Leverage animations for better UX
5. ❌ Avoid inline styles 
6. ❌ Don't create new CSS files - extend tailwind.config.js instead

## Adding New Custom Styles

Edit `tailwind.config.js` to add:
```javascript
theme: {
  extend: {
    colors: { /* new colors */ },
    spacing: { /* new spacing */ },
    animation: { /* new animations */ },
  }
}
```

Then use `@layer components` in `src/index.css` to create new component classes.

## Resources
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Color Reference](https://tailwindcss.com/docs/customizing-colors)
- [Interactive Cheat Sheet](https://tailwindcss.com/docs/installation)
