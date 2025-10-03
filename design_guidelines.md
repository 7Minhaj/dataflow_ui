# Pipeline Configuration Management Web App - Design Guidelines

## Design Approach

**Selected Approach:** Design System (VSCode/Developer Tool Inspired)

**Justification:** This is a utility-focused developer tool requiring efficiency, clarity, and professional aesthetics. Drawing inspiration from VSCode, GitHub's code editor interfaces, and modern developer tools that prioritize function while maintaining visual polish.

**Key Design Principles:**
- Dark-first design for reduced eye strain during extended coding sessions
- Maximum information density without sacrificing clarity
- Immediate visual feedback for all actions
- Professional, technical aesthetic that inspires confidence

---

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary):**
- Background Primary: 220 13% 13% (deep slate, main canvas)
- Background Secondary: 220 13% 18% (sidebar, panels)
- Background Tertiary: 220 13% 23% (hover states, cards)
- Border: 220 13% 28% (subtle dividers)
- Text Primary: 220 9% 92% (high contrast)
- Text Secondary: 220 9% 65% (labels, metadata)
- Text Muted: 220 9% 46% (hints, placeholders)

**Accent Colors:**
- Primary (Actions): 217 91% 60% (vibrant blue for CTAs)
- Success: 142 71% 45% (validation passed, save confirmation)
- Warning: 38 92% 50% (YAML warnings)
- Error: 0 84% 60% (validation errors)
- Info: 199 89% 48% (neutral information)

**Syntax Highlighting Colors:**
- Keywords: 204 70% 65% (cyan-blue)
- Strings: 142 52% 56% (soft green)
- Numbers: 38 75% 65% (amber)
- Comments: 220 9% 55% (muted gray)

### B. Typography

**Font Families:**
- UI Text: Inter, system-ui, sans-serif (clean, readable)
- Code/YAML: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace (ligature support)

**Type Scale:**
- Header (App Title): text-lg font-semibold (18px)
- Section Headers: text-sm font-medium uppercase tracking-wide (12px)
- Body Text: text-sm (14px)
- Code Editor: text-sm leading-relaxed (14px with 1.6 line height)
- Labels: text-xs font-medium (11px)
- Metadata/Timestamps: text-xs text-muted (11px)

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 2, 3, 4, 6, and 8 for consistent rhythm
- Component padding: p-4
- Section gaps: gap-6
- Element spacing: space-y-3
- Icon-text gaps: gap-2

**Grid Structure:**
- Sidebar: Fixed 280px width (w-[280px])
- Main Content: flex-1 with max-width constraint
- Editor/Preview Split: 60/40 split using grid-cols-[1.5fr_1fr]

### D. Component Library

**Navigation Sidebar:**
- Collapsible with transition-all duration-300
- Pipeline list with file icons, hover states (bg-tertiary)
- Active pipeline highlighted with left border accent (border-l-2 border-primary)
- Search input at top with glass-effect background
- Nested folder structure with indentation (pl-6 for sub-items)

**YAML Editor Panel:**
- Monaco Editor integration (full height)
- Line numbers with subtle background differentiation
- Minimap on right edge
- Breadcrumb navigation above editor (pipeline name > section)
- Floating validation status indicator (top-right corner)

**Tabbed Interface:**
- Horizontal tabs: "Globals" | "Pipeline" | "Mappings"
- Active tab: border-b-2 border-primary with text-primary
- Inactive tabs: text-secondary with hover:text-primary transition
- Tab bar with border-b border-border

**Action Button Bar:**
- Sticky top bar with glass-effect background (backdrop-blur-md bg-secondary/80)
- Button cluster: Save (primary) | Validate (outline) | Generate (outline) | Run (success variant)
- Status indicators next to buttons (loading spinners, success checkmarks)

**Validation Panel:**
- Expandable bottom drawer (height auto, max-h-64)
- Error/warning list with line numbers (clickable to jump to code)
- Color-coded severity (red for errors, amber for warnings)
- Collapsible with drag handle

**Log Display:**
- Terminal-style output with monospace font
- Auto-scroll to bottom on new entries
- Timestamp + log level + message format
- Dark background (bg-[#1a1a1a]) with subtle padding

**File Explorer:**
- Tree view with folder icons (chevron expand/collapse)
- File type icons (YAML file icon in accent color)
- Right-click context menu (New, Rename, Delete)
- Drag-and-drop visual feedback

**Header:**
- Height: h-14
- App title (left) with pipeline icon
- User profile/settings dropdown (right)
- Border-bottom separator

**Footer:**
- Height: h-10
- Status bar showing: connection status, last saved timestamp, validation state
- Right-aligned metadata (YAML version, line/col position)

### E. Interactions & Micro-animations

**Transitions:**
- Sidebar collapse: transition-all duration-300 ease-in-out
- Tab switching: fade content with duration-200
- Button hover: scale-[1.02] with subtle shadow increase
- List item hover: smooth background color transition

**Visual Feedback:**
- Save success: brief green flash on save button + checkmark icon (1s duration)
- Validation errors: shake animation on error count badge
- Loading states: skeleton screens for pipeline list, spinner for validation

**States:**
- Focus states: ring-2 ring-primary ring-offset-2 ring-offset-background
- Disabled buttons: opacity-50 cursor-not-allowed
- Active sidebar item: bg-tertiary + left accent border

### F. Responsive Behavior

- Sidebar auto-collapses on mobile (< 768px) to hamburger menu
- Editor switches to full-width when sidebar collapsed
- Tab bar scrollable on mobile with horizontal scroll
- Footer metadata condensed/hidden on narrow screens

---

## Special Considerations

**Code Editor Integration:**
- Monaco Editor with VSCode Dark+ theme
- Integrated YAML IntelliSense and auto-completion
- Inline error markers synchronized with validation results
- Find/replace toolbar matches VSCode styling

**Empty States:**
- "No pipelines found" with create new pipeline CTA
- "Select a pipeline to begin" centered message when none selected

**Performance Indicators:**
- Loading skeleton for file tree (animated pulse)
- Progress bar for pipeline execution
- Network status indicator in footer

This design creates a professional, efficient developer tool that balances technical functionality with modern UI polish, ensuring developers can configure pipelines with confidence and clarity.