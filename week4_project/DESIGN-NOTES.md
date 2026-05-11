# Week 4: Component Architecture

## Component Tree

RootLayout
├── Header
│   └── Nav
├── Main Content
│   ├── Hero
│   └── Card
└── Footer

---

## Components

### Header
- Displays the website title and navigation
- Server Component
- No state

### Nav
- Handles page navigation
- Server Component
- No state

### Hero
- Displays the main welcome section
- Server Component
- No state

### Card
- Reusable content component
- Receives props
- No state

### ThemeToggle
- Toggles dark/light mode
- Client Component
- Uses useState and useEffect

### ContactForm
- Handles form input and validation
- Client Component
- Uses useState

---

## State Ownership

### ThemeToggle
- Stores theme state
- Persists preference using localStorage

### ContactForm
- Stores user input and validation messages

---

## Client vs Server Components

### Client Components
- ThemeToggle
- ContactForm

### Server Components
- Header
- Nav
- Hero
- Card
- Footer
