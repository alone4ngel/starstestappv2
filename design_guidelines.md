# iOS 26 Style Web Application Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Apple's iOS 26 design language, focusing on modern minimalism, depth, and fluid animations that create an authentic mobile-first experience.

## Core Design Elements

### A. Color Palette
**Light Mode:**
- Primary: 0 0% 100% (Pure white backgrounds)
- Secondary: 220 13% 91% (Light gray surfaces)
- Accent: 213 93% 58% (iOS blue)
- Text Primary: 0 0% 0%
- Text Secondary: 0 0% 45%

**Dark Mode:**
- Primary: 0 0% 8% (Deep black backgrounds)
- Secondary: 220 13% 15% (Dark gray surfaces)
- Accent: 213 93% 65% (Brighter iOS blue for dark mode)
- Text Primary: 0 0% 100%
- Text Secondary: 0 0% 70%

### B. Typography
- **Primary Font**: SF Pro Display/Text (fallback: system-ui, -apple-system)
- **Headers**: 600-700 weight, tight letter spacing
- **Body**: 400-500 weight, comfortable line height (1.5-1.6)
- **Caption**: 400 weight, smaller scale

### C. Layout System
**Spacing Units**: Use Tailwind units of 2, 4, 6, and 8 (corresponding to 8px, 16px, 24px, 32px)
- Container padding: p-4 or p-6
- Card spacing: m-4, p-6
- Button padding: px-6 py-3
- Icon margins: m-2

### D. Component Library

**Navigation:**
- Bottom tab bar with 4-5 tabs maximum
- Floating appearance with subtle backdrop blur
- Active tab indicators with smooth transitions
- Settings tab with gear icon

**Cards & Surfaces:**
- Rounded corners (rounded-2xl for cards)
- Subtle shadows with multiple layers
- Glass morphism effects using backdrop blur
- Elevated surfaces with proper z-index hierarchy

**Interactive Elements:**
- iOS-style switches with smooth animations
- Toggle switches should have satisfying spring animations
- Buttons with subtle press animations (scale-95)
- Form inputs with floating labels

**Settings Components:**
- List-style settings rows with dividers
- Toggle switches aligned to the right
- Category headers with proper spacing
- Smooth expand/collapse animations for sub-sections

### E. Animations & Interactions
- **Page Transitions**: Slide animations between tabs (transform translateX)
- **Switch Animations**: Smooth color and position transitions (300ms ease-out)
- **Button Press**: Subtle scale animation (scale-95) on active state
- **Card Hover**: Gentle lift effect with increased shadow
- **Loading States**: Skeleton screens or subtle pulse animations

## Visual Treatment

**Glass Morphism:**
- Use backdrop-blur-md on floating elements
- Semi-transparent backgrounds with border highlights
- Subtle border gradients for depth

**Depth & Hierarchy:**
- Multiple shadow layers for realistic depth
- Proper z-index stacking for overlays
- Subtle gradients on backgrounds for dimensionality

**Mobile-First Design:**
- Touch-friendly button sizes (minimum 44px)
- Comfortable tap targets with adequate spacing
- Swipe gestures where appropriate
- Optimized for thumb navigation

## Settings Page Specifications
- Clean list layout with proper dividers
- Category groupings with subtle headers
- Right-aligned toggle switches
- Smooth animations on state changes
- Search functionality if many settings
- Proper feedback for user actions

## Images
No hero images required - focus on clean, minimal interface with proper use of icons and typography. Use system icons (SF Symbols style) for consistency with iOS aesthetic.