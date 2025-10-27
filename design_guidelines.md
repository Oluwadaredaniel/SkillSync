# SkillSync Design Guidelines

## Design Approach

**Selected Approach:** Design System with Modern Productivity Aesthetics

Drawing inspiration from Linear's precision, Notion's information hierarchy, and professional platforms like LinkedIn, SkillSync will embody a clean, data-forward design that emphasizes clarity and efficiency while maintaining visual sophistication.

**Core Principles:**
- Information clarity over decoration
- Progressive disclosure for complex workflows
- Consistent spatial relationships
- Professional credibility through refined details

## Typography System

**Font Stack:**
- Primary: Inter (400, 500, 600, 700)
- Monospace: JetBrains Mono (for data/metrics)

**Type Scale:**
- Hero Headlines: text-6xl (60px) font-bold, tracking-tight
- Page Titles: text-4xl (36px) font-semibold
- Section Headers: text-2xl (24px) font-semibold
- Card Titles: text-lg (18px) font-medium
- Body Text: text-base (16px) font-normal, leading-relaxed
- Captions/Meta: text-sm (14px) font-medium
- Labels: text-xs (12px) font-medium, uppercase, tracking-wide

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24

**Container Strategy:**
- Landing page: max-w-7xl mx-auto
- Dashboard: max-w-screen-2xl mx-auto with sidebar
- Forms: max-w-2xl mx-auto
- Content sections: px-6 md:px-8 lg:px-12

**Grid System:**
- Dashboard: 12-column grid with gap-6
- Feature cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3, gap-6
- Stat cards: grid-cols-2 lg:grid-cols-4, gap-4

## Page-Specific Layouts

### Landing Page (/)

**Hero Section (90vh):**
- Full-width container with gradient mesh background
- Two-column layout: 60% content (left) / 40% visual (right)
- Left: Headline + 2-line subtitle + CTA button group (primary + secondary)
- Right: Animated skill network visualization (SVG nodes/connections)
- Floating metric cards overlay: "10k+ Skills Tracked", "5000+ Careers Launched"

**Value Proposition Section:**
- Three-column grid showcasing core features
- Each card: Large icon (64px), title, 2-sentence description, subtle "Learn more" link
- Icons: Brain (AI Analysis), Rocket (Career Path), Chart (Progress Tracking)

**How It Works Section:**
- Horizontal timeline with 4 steps
- Each step: Number badge, title, description, connecting line
- Alternating left/right layout for visual interest

**Social Proof Section:**
- Testimonial slider with 3 visible cards
- Each card: Quote, avatar, name, role, company
- Below: Logo wall of partner companies (grayscale, 6 logos)

**Final CTA Section:**
- Centered layout, gradient background treatment
- Bold headline + subtext
- Single prominent CTA button
- Bottom: "Trusted by 10,000+ professionals" with mini avatars

### Authentication Pages (/auth)

**Layout:**
- Split screen: 40% branding panel (left) / 60% form panel (right)
- Left panel: Logo, headline, rotating benefit statements
- Right panel: max-w-md centered form
- Tabbed interface: "Sign In" / "Sign Up"
- Google OAuth button: Full-width, icon + text, subtle border
- Divider: "or continue with email"
- Form fields: Stacked, generous spacing (mb-6)
- Bottom: Legal links (text-sm, muted)

### Onboarding Wizard (/onboarding)

**Container:** max-w-3xl mx-auto, py-12

**Progress Indicator:**
- Top: Horizontal stepper with 4 steps
- Active step: Bold, connected line
- Completed steps: Checkmark icon
- Upcoming: Muted, dashed line

**Step Layouts:**

Step 1 (Basic Info): Two-column form, role dropdown, experience slider with value display

Step 2 (Skills): Tag input with autocomplete dropdown, skill level selector (3 buttons: Beginner/Intermediate/Advanced), added skills display as removable chips below

Step 3 (Career Goal): Large textarea for desired role, timeline selector (radio cards: 3mo/6mo/12mo/24mo), each card shows icon + timeframe

Step 4 (Preferences): Grid of preference cards (2x2), each card: Icon, title, checkbox, description

**Navigation:**
- Fixed bottom bar: "Back" (text button) + "Continue" (primary button)
- Final step shows "Complete Onboarding"

### Dashboard (/dashboard)

**Layout Structure:**
- Persistent left sidebar (240px): Logo, navigation menu, profile section at bottom
- Main content: Full-width with py-8 px-12
- Top bar: Welcome message + date, search bar, notification bell, theme toggle, profile avatar

**Content Grid:**
- Hero stats row: 4 metric cards (grid-cols-4, gap-4)
  - Each card: Large number, label, trend indicator (↑/↓ with percentage)

**Main Content (Two-column):**

Left Column (2/3 width):
- **Skill Bubble Chart Card:**
  - Header: "Your Skill Universe" + "Analyze Resume" CTA
  - Interactive bubble chart (400px height)
  - Skills grouped by category with size indicating proficiency
  
- **Learning Path Timeline:**
  - Header: "Your Journey" + "Generate Roadmap" CTA
  - Vertical timeline with milestone cards
  - Each milestone: Date, title, completion checkbox, description, linked resources

Right Column (1/3 width):
- **Recommendations Feed:**
  - Scrollable card list (max-h-[600px])
  - Each card: Icon, title, brief, "Start Learning" button, dismiss icon
  
- **Live Activity Stream:**
  - Real-time updates container
  - Each update: Timestamp, event type icon, message
  - Subtle pulse animation for new items

### Explore Page (/explore)

**Layout:**
- Full-width hero: Search bar (max-w-2xl centered) with autocomplete
- Filter bar: Category pills (scrollable horizontal)
- Trending Skills Heatmap: Grid visualization showing skill popularity
- Below: Skill cards in masonry layout (3 columns)
- Each card: Skill name, trend graph (mini), demand indicator, "Add to Profile" button

### Profile Page (/profile)

**Two-column layout:**

Left (1/3):
- Avatar upload (circular, 160px, hover overlay for change)
- Name, role, location
- Edit profile button
- Stats sidebar: Skills count, paths completed, streak days

Right (2/3):
- Tabbed sections: "Overview" / "Skills" / "Learning Paths" / "Settings"
- Overview tab: Bio textarea, connected accounts cards, preferences summary
- Skills tab: Categorized skill list with proficiency bars
- Settings tab: Form sections with clear headers and spacing

## Component Library

### Navigation
- **Top Nav:** h-16, backdrop-blur, border-b, sticky positioning
- **Sidebar Nav:** w-60, items with px-4 py-2, rounded-md, icon + label, active state with subtle background

### Buttons
- **Primary:** px-6 py-3, rounded-lg, font-medium
- **Secondary:** px-6 py-3, rounded-lg, border, font-medium
- **Ghost:** px-4 py-2, hover background only
- **Icon Button:** w-10 h-10, rounded-full, centered icon

### Cards
- **Standard Card:** rounded-xl, border, p-6, backdrop-blur on hover
- **Stat Card:** p-6, rounded-lg, border
- **Feature Card:** p-8, rounded-xl, border, hover lift effect (translate-y-1)

### Forms
- **Input Fields:** h-12, px-4, rounded-lg, border, focus ring
- **Textareas:** p-4, rounded-lg, border, min-h-32
- **Select Dropdowns:** h-12, px-4, rounded-lg, border, chevron icon
- **Checkboxes/Radios:** w-5 h-5, rounded (checkbox) / rounded-full (radio)

### Data Visualization
- **Charts:** Recharts library, responsive containers with min-h-[300px]
- **Progress Bars:** h-2, rounded-full, with percentage label
- **Skill Tags:** px-3 py-1.5, rounded-full, text-sm, with remove icon for editable contexts

### Feedback Elements
- **Toast Notifications:** Fixed top-right, rounded-lg, p-4, max-w-sm, slide-in animation
- **Loading States:** Skeleton screens with pulse animation, matching component shapes
- **Empty States:** Centered, icon (64px), headline, description, CTA button

### Overlays
- **Modals:** max-w-2xl, rounded-xl, p-8, backdrop blur background
- **Dropdowns:** rounded-lg, border, shadow-lg, py-2

## Images

**Hero Section:** 
Abstract 3D illustration showing interconnected nodes forming a network/brain pattern with floating skill badges. Style: Modern, tech-forward, slight depth of field. Dimensions: ~800x600px, positioned right side of hero.

**Feature Section Icons:**
Custom SVG icons (64x64px) for: Brain (AI Analysis), Rocket (Career Growth), Chart (Analytics), Target (Goals), Book (Learning), Users (Community). Style: Outlined, consistent stroke width.

**Testimonial Avatars:**
Professional headshots (80x80px circular) showing diverse professionals. Placeholder: Initials on gradient backgrounds.

**Dashboard Empty States:**
Friendly illustrations for: "No skills yet" (person with question mark), "No learning paths" (road with signpost), "No recommendations" (lightbulb). Style: Minimal line art, accent color.

**Profile/Social Proof:**
Company logos for partner organizations (grayscale), user avatars for activity streams (40x40px circular).

## Animations

**Use sparingly:**
- Page transitions: Fade in with slight upward motion (20px)
- Skill bubble chart: Gentle floating/breathing effect
- Live activity feed: Slide in from right for new items
- Progress bars: Animate to value on mount
- Button hovers: Subtle scale (1.02) or background shift
- No auto-playing carousels or distracting motion

## Accessibility

- Semantic HTML5 elements throughout
- ARIA labels on all interactive components
- Focus visible states: 2px ring with offset
- Keyboard navigation: Logical tab order, skip links
- Form inputs: Associated labels, error messages linked via aria-describedby
- Minimum touch targets: 44x44px
- Contrast ratios meeting WCAG AA standards