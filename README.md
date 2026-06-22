# Keychain

A modern form builder built with React, TypeScript, and Vite.

## Tech Stack

- React
- TypeScript
- Vite
- ESLint

## Getting Started

```bash
npm install
npm run dev
```

## Available Scripts

```bash
npm run dev      # Start development server
```

# Keychain Form Builder

A dynamic form builder built with React, TypeScript and Vite that allows users to create custom forms, configure field-level validations, define conditional logic, collect responses, generate calculations, and export submissions as PDF.

---

# Demo Features

## Template Management

- Create Templates
- Edit Templates
- Delete Templates
- View Template Statistics
- Auto-save before Preview
- Local Storage Persistence

---

## Supported Field Types

### 1. Single Line Text

Supports:

- Label
- Description
- Placeholder
- Required
- Hidden by Default
- Min Length
- Max Length
- Prefix
- Suffix

---

### 2. Multi Line Text

Supports:

- Label
- Description
- Placeholder
- Required
- Hidden by Default
- Min Length
- Max Length
- Rows

---

### 3. Number

Supports:

- Label
- Description
- Required
- Hidden by Default
- Min Value
- Max Value
- Decimal Places
- Prefix
- Suffix

---

### 4. Date

Supports:

- Label
- Description
- Required
- Hidden by Default
- Minimum Date
- Maximum Date
- Prefill Today's Date

---

### 5. Single Select

Supports:

- Dropdown
- Radio Buttons
- Tiles

Configuration:

- Options Management
- Required
- Hidden by Default

---

### 6. Multi Select

Supports:

- Multiple Option Selection
- Minimum Selections
- Maximum Selections
- Required
- Hidden by Default

---

### 7. File Upload

Supports:

- Allowed File Types
- Maximum Number of Files
- Maximum File Size
- Required
- Hidden by Default

Displays:

- Uploaded File Name
- Uploaded File Size
- File Metadata

---

### 8. Section Header

Supports:

- Title
- Subtitle
- Multiple Heading Sizes

---

### 9. Calculation

Supports:

- Sum
- Average
- Minimum
- Maximum

Calculations update dynamically as source fields change.

---

# Conditional Logic Engine

Each field can define one or more conditions.

Supported Effects:

- Show
- Hide
- Required
- Not Required

Examples:

- Show "Class Details" when Roll Number equals 8
- Make "Parent Name" required when Age < 18
- Hide fields based on previous selections

Conditions are evaluated in real-time during form filling.

---

# Validation Engine

Supported Validations:

## Text

- Required
- Min Length
- Max Length

## Number

- Required
- Min Value
- Max Value
- Decimal Validation

## Date

- Min Date
- Max Date

## Multi Select

- Min Selections
- Max Selections

## File Upload

- Max Files
- File Size Limits
- Allowed File Types

---

# Response Management

Users can:

- Submit Responses
- View Submitted Responses
- View Response Details
- Delete Responses
- Download Responses as PDF

Stored Response Information:

- Response ID
- Submission Timestamp
- Field Values
- Calculation Results

---

# PDF Export

Supports:

- Form Title
- Submission Timestamp
- Field Labels
- Submitted Values
- File Upload Information
- Calculation Results

Uses browser-native Print to PDF functionality.

---

# Drag and Drop Reordering

Built using:

- @dnd-kit/core
- @dnd-kit/sortable

Users can reorder fields directly inside the Builder.

---

# Architecture

The application follows a registry-driven architecture.

## Field Registry Pattern

Every field type contains:

- Definition
- Renderer
- Settings

Example:

fields/
├── SingleLineText/
│ ├── definition.ts
│ ├── Renderer.tsx
│ └── Settings.tsx

This allows new field types to be added with minimal changes to the rest of the application.

---

# Folder Structure

src/
├── app/
│ └── router/
│
├── components/
│ ├── BuilderCanvas/
│ ├── BuilderSidebar/
│ ├── BuilderProperties/
│ ├── ConditionsSection/
│ ├── Toast/
│ └── SortableField/
│
├── fields/
│ ├── SingleLineText/
│ ├── MultiLineText/
│ ├── Number/
│ ├── Date/
│ ├── SingleSelect/
│ ├── MultiSelect/
│ ├── FileUpload/
│ ├── SectionHeader/
│ └── Calculation/
│
├── hooks/
│ ├── useBuilder.ts
│ ├── useTemplates.ts
│ ├── useTemplatePersistence.ts
│ └── useToast.ts
│
├── pages/
│ ├── TemplatesPage/
│ ├── BuilderPage/
│ ├── FillPage/
│ ├── ResponsesPage/
│ └── ResponseDetailsPage/
│
├── registry/
│ └── fieldRegistry.ts
│
├── storage/
│ └── localStorage.ts
│
├── engines/
│ └── calculation/
│
├── types/
│
├── utils/
│ ├── validateField.ts
│ ├── evaluateFieldConditions.ts
│ ├── generateFieldKey.ts
│ └── calculation helpers
│
└── constants/

---

# Technical Decisions

## Registry Pattern

Chosen to make field types extensible and maintainable.

A new field type can be introduced by registering:

- Definition
- Renderer
- Settings

without modifying core rendering logic.

---

## Local Storage

Chosen instead of a backend because:

- Assignment requirement
- Simpler setup
- Fully offline capable
- No external dependencies

Storage Keys:

- keychain_templates
- keychain_responses

---

## Type Safety

Implemented using:

- TypeScript Discriminated Unions
- Generic Field Definitions
- Strongly Typed Renderers
- Runtime Condition Evaluation

---

# Tech Stack

- React
- TypeScript
- Vite
- React Router
- Tailwind CSS
- dnd-kit
- nanoid
- Lucide React

---

# Running Locally

Install dependencies:

npm install

Start development server:

npm run dev

Create production build:

npm run build

Preview production build:

npm run preview

---

# Future Improvements

- Backend Persistence
- Authentication
- Form Sharing
- Public Form URLs
- Advanced Condition Groups (AND / OR)
- Formula Builder
- CSV Export
- Template Versioning
- Collaborative Editing

---

# Highlights

- Registry-Based Architecture
- Dynamic Form Rendering
- Real-Time Conditional Logic
- Dynamic Calculations
- Drag & Drop Builder
- Response Management
- PDF Export
- Strong Type Safety
- Fully Client-Side Implementation

### Generate a New Field

Use the field generator to scaffold a new field type:

```bash
npm run generate-field Rating
```

This creates:

```txt
src/fields/Rating
├── Renderer.tsx
├── Settings.tsx
├── definition.ts
├── types.ts
└── index.ts
```

After generation:

1. Register the field definition in `fieldRegistry.ts`
2. Add field metadata entry in `FIELD_METADATA`
3. Implement field-specific renderer and settings logic

This significantly reduces the boilerplate required when introducing new field types.

```

```
