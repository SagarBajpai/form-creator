# AI Usage Disclosure

## Overview

AI tools were used throughout the development process as an engineering assistant for brainstorming, architecture discussions, code reviews, bug investigation, and implementation acceleration.

All architectural decisions, feature prioritization, implementation choices, debugging, testing, and final code integration were performed manually.

The project was not generated end-to-end by AI.

---

# How AI Was Used

## 1. Architecture Discussions

AI was used to evaluate multiple implementation approaches before development.

Examples:

- Registry Pattern vs switch-case based rendering
- Preview Page vs Builder Preview Modal
- Response Storage Design
- Condition Engine Design
- PDF Export Strategy
- Drag and Drop Library Selection

Final architectural decisions were made manually after evaluating trade-offs.

---

## 2. Boilerplate and Repetitive Code Generation

AI was used to accelerate implementation of repetitive patterns such as:

- Field Renderer Components
- Field Settings Components
- Validation Functions
- Local Storage Helpers
- Type Definitions
- Reusable UI Components

Generated code was reviewed, modified, and integrated manually.

---

## 3. TypeScript Assistance

AI was used extensively for:

- Generic Type Design
- Discriminated Unions
- Renderer Prop Typing
- Registry Type Safety
- Error Resolution

Several generated approaches were rejected and replaced with stricter type-safe implementations.

---

## 4. Bug Investigation

AI assisted in debugging issues including:

- Condition Evaluation Logic
- Field Visibility Rules
- Response Persistence
- Calculation Field Updates
- File Upload Validation
- Drag and Drop Integration
- Renderer Type Compatibility

The root cause analysis and final fixes were validated manually.

---

## 5. Documentation

AI assisted in drafting:

- README.md
- Architecture Notes
- Feature Documentation
- Project Explanations

All documentation was reviewed and adjusted to accurately represent the final implementation.

---

# Places Where AI Suggestions Were Rejected

Several AI-generated recommendations were intentionally not implemented.

## Display Type Overengineering

AI initially suggested more complex display abstractions for select fields.

Decision:

Implemented only the assignment-required display types:

- Dropdown
- Radio
- Tiles

Reason:

Avoid unnecessary abstraction and keep the solution focused on requirements.

---

## Usage of `any`

Several AI-generated solutions proposed using `any` to simplify generic typing.

Decision:

Rejected.

Implemented fully typed generic field definitions and renderer contracts.

Reason:

Maintaining strict TypeScript type safety was preferred.

---

## Calculation Storage Strategy

AI suggested persisting calculated values in responses.

Decision:

Calculated values are derived at runtime and only persisted where appropriate during submission.

Reason:

Avoid duplicate sources of truth.

---

## PDF Generation Libraries

AI suggested dedicated PDF generation libraries.

Decision:

Used browser-native Print to PDF functionality.

Reason:

Simpler implementation, fewer dependencies, and sufficient for assignment requirements.

---

## Drag and Drop Alternatives

AI proposed both drag-and-drop and move up/down approaches.

Decision:

Implemented drag-and-drop using dnd-kit.

Reason:

Provides a better user experience and aligns with modern form builders.

---

## Excessive Abstractions

AI frequently suggested additional abstraction layers.

Examples:

- Generic Field Factories
- Complex Validation Frameworks
- Multiple Context Providers

Decision:

Rejected.

Reason:

The project size did not justify the additional complexity.

---

# Human-Led Decisions

The following aspects were designed and driven manually:

- Overall project architecture
- Folder structure
- Registry pattern adoption
- Field modeling strategy
- Conditional logic behavior
- Response storage design
- Validation rules
- UX decisions
- Feature prioritization
- Refactoring decisions
- Final code review

---

# Development Approach

AI was treated similarly to:

- Documentation
- Stack Overflow
- Technical blogs
- Code examples

It served as a productivity and research tool rather than an autonomous implementation tool.

Every feature was:

1. Designed
2. Implemented
3. Reviewed
4. Tested

before being accepted into the final codebase.

---

# Reflection

AI significantly accelerated development by reducing time spent on boilerplate code, documentation, and implementation exploration.

However, successful completion of the project still required:

- Frontend architecture knowledge
- React expertise
- TypeScript proficiency
- State management decisions
- Debugging skills
- Validation design
- UX decisions
- System design trade-offs

The final implementation reflects a combination of human engineering judgment and AI-assisted productivity.
