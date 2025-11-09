# Design Guidelines: Modern Blog Platform

## Design Approach
**Reference-Based with System Foundation**
Primary inspiration: Medium, Ghost, and Substack for their content-first philosophy
Supporting system: Material Design principles for components and interactions
Core principle: Typography and readability drive all design decisions

## Typography System
**Font Stack:**
- Headlines: Inter (weights: 700, 800) via Google Fonts
- Body/UI: Inter (weights: 400, 500, 600)
- Code blocks: JetBrains Mono (weight: 400)

**Hierarchy:**
- H1 (Page titles): text-5xl md:text-6xl font-bold
- H2 (Article titles in lists): text-2xl md:text-3xl font-bold
- H3 (Section headers): text-xl font-semibold
- Body: text-base md:text-lg leading-relaxed
- Meta text (dates, authors): text-sm font-medium
- Captions: text-sm

**Reading Experience:**
- Article content: max-w-2xl for optimal line length (60-75 characters)
- Line height: leading-relaxed (1.625) for body text
- Paragraph spacing: space-y-6 for article content

## Layout System
**Spacing Units:** Standardize on 4, 6, 8, 12, 16, 20, 24 (Tailwind units)

**Page Containers:**
- Full-width sections: w-full with inner max-w-7xl mx-auto px-6
- Content areas: max-w-6xl mx-auto
- Article reading: max-w-2xl mx-auto

**Responsive Grid:**
- Desktop: 3-column grid for blog cards (grid-cols-3)
- Tablet: 2-column (md:grid-cols-2)
- Mobile: Single column (grid-cols-1)
- Gap spacing: gap-8 for cards, gap-6 for tighter layouts

## Component Library

### Navigation Header
- Fixed/sticky positioning (sticky top-0 z-50)
- Horizontal layout with logo left, navigation center, user actions right
- Height: h-16
- Icons: Heroicons (search, user menu, notifications)
- Simplified navigation: Logo, "Home", "My Posts", "Write" button (prominent), User Avatar dropdown

### Hero Section (Homepage)
- Large featured hero with latest/featured post
- Height: min-h-[500px] on desktop
- Large background image with gradient overlay for text readability
- Hero content: Post title (text-4xl md:text-5xl), excerpt (text-lg md:text-xl), author info, read time
- CTA button with backdrop-blur-md bg-white/20 treatment
- Image: High-quality editorial/lifestyle photography relevant to featured content

### Blog Post Cards
- Structured card layout with aspect-ratio-[16/9] image on top
- Content padding: p-6
- Elements stacked: Image → Category badge → Title → Excerpt → Author row (avatar + name + date)
- Hover effect: Subtle lift (hover:-translate-y-1 transition-transform)
- Category badges: Rounded full pills with uppercase text-xs font-semibold

### Article Reading Page
- Generous top spacing: pt-16 pb-24
- Article header: Title (text-4xl md:text-5xl font-bold) → Author info row → Hero image (optional, full-width within max-w-4xl) → Meta info (date, read time, share buttons)
- Content spacing: mt-12 from header
- Rich text: Proper heading hierarchy, blockquotes with border-l-4 and pl-6, lists with proper indentation
- Code blocks: Syntax highlighted with background distinction
- Images within content: Rounded corners (rounded-lg), shadow, max-w-full with captions

### Rich Text Editor (Content Creation)
- Toolbar: Sticky at top with common formatting options
- Editor area: min-h-screen for comfortable writing
- Live preview toggle option
- Format buttons: Bold, Italic, Headings, Lists, Links, Images, Code blocks
- Clean, minimal toolbar design using Heroicons
- Side-by-side draft/publish status indicator

### User Profile Elements
- Circular avatars: w-10 h-10 for inline, w-16 h-16 for profile pages
- Author bylines: Avatar + Name + Date in horizontal flex layout
- Profile pages: Header with larger avatar, bio, post count, join date

### Forms & Inputs
- Input fields: Outlined style with focus ring
- Height: h-12 for text inputs
- Padding: px-4
- Buttons: Primary (solid), Secondary (outlined)
- Button heights: h-12 for standard, h-10 for compact
- Rounded corners: rounded-lg for inputs and buttons

### Footer
- Multi-column layout: About/Links/Newsletter/Social (4 columns desktop, stack on mobile)
- Padding: py-16
- Newsletter signup: Inline form with email input + subscribe button
- Social icons: Heroicons, horizontal row
- Copyright and legal links at bottom

### Blog Post Listing Page
- Header section: Page title + optional filter/sort controls
- Grid layout: 3-column as described above
- Pagination: Centered, numbered with prev/next buttons
- Load more option as alternative to pagination
- Empty state: Centered message with "Start Writing" CTA when no posts

### Dashboard (My Posts)
- Tabbed interface: "Published" / "Drafts"
- Table/card hybrid view showing: Thumbnail, Title, Status, Date, Actions (Edit/Delete)
- "New Post" button: Prominent, top-right positioning
- Quick stats row: Total posts, drafts, views (if tracking)

## Images
**Hero Image (Homepage):**
- Description: High-quality lifestyle or editorial photography - think workspace with coffee, open book in natural light, or abstract creative imagery
- Placement: Full-width background in hero section with gradient overlay
- Dimensions: Minimum 1920x1080, optimized for web

**Blog Post Featured Images:**
- Description: Relevant to post content - can be stock photography, illustrations, or custom graphics
- Placement: Top of each blog card and as hero image in individual post view
- Dimensions: 16:9 aspect ratio, minimum 1200x675

**User Avatars:**
- Description: User-uploaded profile photos or generated avatars
- Placement: Throughout interface (headers, bylines, comments)
- Dimensions: Square, various sizes (40x40 to 128x128)

## Animations
**Minimal, purposeful motion:**
- Card hover: Gentle lift (translate-y-1)
- Page transitions: Fade in content on load
- Button interactions: Scale on active (scale-95)
- **NO** scroll animations, parallax, or decorative motion
- Focus on instant, responsive feedback

## Accessibility
- Semantic HTML throughout (article, header, nav, main, footer tags)
- Proper heading hierarchy (no skipped levels)
- ARIA labels for icon-only buttons
- Focus visible states on all interactive elements
- Sufficient contrast for all text (meet WCAG AA)
- Alt text required for all images