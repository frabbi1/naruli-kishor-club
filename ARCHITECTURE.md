# Architecture & Code Organization

This document explains the architectural decisions and code organization of the Naruli Kishore Club website.

## 🏗️ Project Architecture

### Core Principles

1. **Separation of Concerns** - Each file has a single, well-defined responsibility
2. **DRY (Don't Repeat Yourself)** - No hardcoded values or duplicated logic
3. **Type Safety** - Strong typing throughout with TypeScript
4. **Maintainability** - Easy to update and extend
5. **Scalability** - Ready for growth and new features

---

## 📁 Directory Structure

```
src/app/
├── core/                    # Core functionality (constants, enums, utils, config)
│   ├── constants/           # Application-wide constants
│   ├── enums/               # TypeScript enums
│   ├── config/              # Configuration files
│   ├── utils/               # Utility functions
│   └── index.ts             # Barrel export
├── models/                  # TypeScript interfaces
├── services/                # Business logic & data services
├── ui-core/                 # Reusable UI components
├── pages/                   # Page components
│   ├── header/
│   ├── footer/
│   ├── home/
│   ├── members/
│   ├── activities/
│   ├── activity-detail/
│   └── join/
└── app.routes.ts            # Route configuration
```

---

## 🎯 Core Module Organization

### Constants (`src/app/core/constants/`)

**Purpose:** Store all magic numbers and configuration values

#### `pagination.constants.ts`
```typescript
PAGINATION_CONSTANTS = {
  ITEMS_PER_PAGE: 6,
  MAX_VISIBLE_PAGES: 5,
  INITIAL_PAGE: 1
}
```

#### `display.constants.ts`
```typescript
DISPLAY_CONSTANTS = {
  RECENT_ACTIVITIES_COUNT: 3,
  MEMBER_INITIALS_MAX_LENGTH: 2,
  AVATAR_SIZES: { SMALL: 24, MEDIUM: 32, LARGE: 48 },
  LINE_CLAMP: { ONE: 1, TWO: 2, THREE: 3, FOUR: 4 },
  MIN_HEIGHTS: { ... }
}
```

#### `api.constants.ts`
```typescript
API_CONSTANTS = {
  DATA_PATH: '/assets/data',
  ENDPOINTS: {
    CLUB_INFO: 'club-info.json',
    MEMBERS: 'members.json',
    ...
  }
}
```

#### `validation.constants.ts`
```typescript
VALIDATION_CONSTANTS = {
  ERROR_MESSAGES: { ... },
  FIELD_NAMES: { ... }
}
```

#### `css-classes.constants.ts`
```typescript
CSS_CLASSES = {
  ACTIVITY_TYPE: { ... },
  FEATURE_COLORS: { ... }
}
```

#### `storage.constants.ts`
```typescript
STORAGE_KEYS = {
  JOIN_REQUESTS: 'joinRequests'
}
```

#### `date.constants.ts`
```typescript
DATE_CONSTANTS = {
  LOCALE: 'en-US',
  FORMAT_OPTIONS: { year: 'numeric', month: 'long', day: 'numeric' }
}
```

### Enums (`src/app/core/enums/`)

**Purpose:** Define type-safe constants for specific domains

- `ActivityType` - Activity categories (CURRENT, PAST, FUTURE, ALL)
- `ButtonVariant` - Button styles (PRIMARY, SECONDARY, ACCENT, OUTLINE)
- `ButtonSize` - Button sizes (SMALL, MEDIUM, LARGE)
- `CardShadow` - Card shadow options (NONE, SMALL, MEDIUM, LARGE)
- `ModalSize` - Modal sizes (SMALL, MEDIUM, LARGE, EXTRA_LARGE, FULL)

### Config (`src/app/core/config/`)

**Purpose:** Application configuration

#### `routes.config.ts`
```typescript
ROUTE_PATHS = {
  HOME: '',
  MEMBERS: 'members',
  ACTIVITIES: 'activities',
  ...
}

ROUTE_LABELS = {
  HOME: 'Home',
  MEMBERS: 'Members',
  ...
}
```

#### `app.config.constants.ts`
```typescript
APP_CONFIG = {
  SCROLL_BEHAVIOR: 'smooth',
  HEADER_HEIGHT: 72,
  Z_INDEX: { ... },
  TRANSITIONS: { ... },
  FORM: { ... }
}
```

### Utils (`src/app/core/utils/`)

**Purpose:** Reusable utility functions

#### `StringUtils`
- `getInitials(name)` - Extract initials from name
- `truncate(text, maxLength)` - Truncate text

#### `DateUtils`
- `formatDate(dateString)` - Format date to localized string
- `getCurrentYear()` - Get current year
- `isPast(dateString)` - Check if date is in past
- `isFuture(dateString)` - Check if date is in future

#### `StyleUtils`
- `getActivityTypeClass(type, variant)` - Get CSS class for activity type
- `getFeatureColorClass(id)` - Get CSS class for feature

---

## 🗂️ Data Management

### JSON Data Files (`src/assets/data/`)

**All content is externalized to JSON files:**

1. **club-info.json** - Club information, features, page labels
2. **members.json** - Member details
3. **activities.json** - Activities with sections
4. **testimonials.json** - Testimonials
5. **pages.json** - Page-specific content (titles, labels, messages)
6. **navigation.json** - Navigation links and labels

### Data Service (`src/app/services/data.service.ts`)

**Single source for all data operations:**

```typescript
class DataService {
  - getClubInfo()
  - getMembers()
  - getActivities()
  - getActivityById(id)
  - getTestimonials()
  - getPageContent()
  - getNavigationData()
  - submitJoinRequest(request)
}
```

**Benefits:**
- Centralized data access
- Uses constants for endpoints
- Type-safe with interfaces
- Easy to swap to real API later

---

## 🧩 Component Organization

### File Structure Pattern

Each component follows this pattern:

```
component-name/
├── component-name.component.ts      # Logic only
├── component-name.component.html    # Template only
└── component-name.component.css     # Styles (if needed)
```

**Benefits:**
- Clear separation of concerns
- Easier to maintain
- Better IDE support
- Team-friendly

### Component Responsibilities

**Smart Components (Pages):**
- Load data from services
- Handle business logic
- Pass data to presentational components

**Presentational Components (UI Core):**
- Receive data via @Input
- Emit events via @Output
- No business logic
- Reusable across app

---

## 🎨 UI Core Components

### Design System

All UI components are in `src/app/ui-core/`:

- **Button** - Variants, sizes, full-width option
- **Input** - Form input with validation
- **Textarea** - Multi-line input with validation
- **Select** - Dropdown select
- **Card** - Container with shadows and hover
- **Modal** - Popup dialog
- **Image Viewer** - Full-screen image gallery

**Usage:**
```typescript
import { ButtonComponent, CardComponent } from './ui-core';
```

---

## 🔄 Data Flow

```
JSON Files → DataService → Components → Templates
```

1. **JSON Files** - Store all content
2. **DataService** - Load and provide data
3. **Components** - Process and prepare data
4. **Templates** - Display data

**No hardcoded content anywhere!**

---

## 🛠️ Best Practices Implemented

### 1. Constants Over Magic Numbers

❌ **Bad:**
```typescript
itemsPerPage = 6;
```

✅ **Good:**
```typescript
itemsPerPage = PAGINATION_CONSTANTS.ITEMS_PER_PAGE;
```

### 2. Enums Over String Literals

❌ **Bad:**
```typescript
activeFilter: 'all' | 'current' | 'past' | 'future' = 'current';
```

✅ **Good:**
```typescript
activeFilter: ActivityType = ActivityType.CURRENT;
```

### 3. Utility Functions Over Duplication

❌ **Bad:**
```typescript
// Repeated in multiple components
formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {...});
}
```

✅ **Good:**
```typescript
formatDate = DateUtils.formatDate;
```

### 4. JSON Over Hardcoded Strings

❌ **Bad:**
```typescript
<h1>Our Members</h1>
```

✅ **Good:**
```typescript
<h1>{{ pageContent?.title }}</h1>
```

### 5. Centralized Configuration

❌ **Bad:**
```typescript
navigate(['/activities']);
```

✅ **Good:**
```typescript
navigate([`/${ROUTE_PATHS.ACTIVITIES}`]);
```

---

## 📊 Type Safety

### Interfaces for All Data

Every data structure has a TypeScript interface:

```typescript
// Models
ClubInfo
Member
Activity
Testimonial
JoinRequest
PageContent
...
```

**Benefits:**
- Compile-time type checking
- IntelliSense support
- Prevents runtime errors
- Self-documenting code

---

## 🔌 Extensibility

### Adding New Features

**1. New Page:**
```bash
# 1. Create component
ng generate component pages/new-page

# 2. Add route to ROUTE_PATHS
# 3. Add route configuration
# 4. Add page content to pages.json
```

**2. New UI Component:**
```bash
# 1. Create in ui-core/
# 2. Export from ui-core/index.ts
# 3. Use throughout app
```

**3. New Constant:**
```typescript
// Add to appropriate constants file
export const NEW_CONSTANTS = {
  VALUE: 'value'
} as const;
```

---

## 🎯 Key Decisions

### Why This Architecture?

1. **Maintainability**
   - Change once, reflect everywhere
   - Easy to find and update values
   - Clear code organization

2. **Type Safety**
   - Catch errors at compile time
   - Better IDE support
   - Self-documenting

3. **Scalability**
   - Easy to add new features
   - Clear patterns to follow
   - Reusable components

4. **Team Collaboration**
   - Clear file structure
   - Well-defined responsibilities
   - Easy onboarding

5. **Performance**
   - Lazy-loaded routes
   - Optimized bundles
   - Efficient data loading

---

## 📝 Code Quality

### Enforced Standards

- ✅ No magic numbers
- ✅ No hardcoded strings (in templates)
- ✅ Type-safe enums
- ✅ Centralized constants
- ✅ Utility functions for common operations
- ✅ Separation of concerns
- ✅ Single responsibility principle

### Testing Strategy

**Unit Tests:**
- Test utility functions
- Test component logic
- Mock data services

**Integration Tests:**
- Test page flows
- Test form validation
- Test navigation

---

## 🚀 Performance Considerations

1. **Lazy Loading** - Routes loaded on demand
2. **Code Splitting** - Separate bundles per page
3. **Constants** - Minimal runtime overhead
4. **Utilities** - Shared logic, no duplication

---

## 📖 Documentation

**For Developers:**
- This file (ARCHITECTURE.md)
- README.md - Project overview
- Inline code comments
- TypeScript interfaces (self-documenting)

**For Users:**
- QUICK-START.md
- IMAGES-GUIDE.md
- DEPLOYMENT.md

---

## 🔍 Finding Things

### Quick Reference

**Need to change:**
- **A number?** → Check `core/constants/`
- **A string?** → Check `assets/data/*.json`
- **A route?** → Check `core/config/routes.config.ts`
- **A style class?** → Check `core/constants/css-classes.constants.ts`
- **A utility?** → Check `core/utils/`

**Need to add:**
- **New page?** → `pages/` + route config
- **New component?** → `ui-core/` or `pages/`
- **New constant?** → `core/constants/`
- **New enum?** → `core/enums/`

---

## ✅ Quality Checklist

Before making changes:
- [ ] Is this value used in multiple places? → Use constant
- [ ] Is this a set of related options? → Use enum
- [ ] Is this text content? → Move to JSON
- [ ] Is this logic duplicated? → Create utility function
- [ ] Does this component have multiple responsibilities? → Split it

---

**Last Updated:** December 5, 2025
**Architecture Version:** 2.0 - Fully Refactored

