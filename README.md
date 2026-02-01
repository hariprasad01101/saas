# BuildSafe

**BuildSafe** is a multi-tenant B2B SaaS platform designed for construction companies to manage **site access**, **contractor compliance**, **approval workflows**, and **operational visibility**.

This project is built as a **production-style system**, not a demo or tutorial app. It is intentionally designed to demonstrate **real-world system design**, **security**, and **scalability awareness** expected by international startups (UK / EU / Netherlands).

---

## 📌 Problem Statement

Construction companies manage multiple active sites and work with many **external contractors** (electrical, plumbing, painting, etc.).

In real life, site access and compliance are often handled via:

* WhatsApp messages
* Phone calls
* Excel sheets
* Manual approvals

This leads to:

* Overcrowded sites
* Expired or missing safety documents
* No audit trail
* High safety and compliance risk

**BuildSafe solves this by providing a centralized, workflow-driven system to control who can access a site, when, and under what conditions.**

---

## 🧠 What BuildSafe Is (and Is Not)

### ✅ BuildSafe IS

* A **private internal SaaS platform** for construction companies
* A **site access & compliance management system**
* A **multi-tenant B2B application**
* A **workflow-driven system** (not just CRUD)

### ❌ BuildSafe IS NOT

* A public marketplace
* A tender or bidding platform
* A social feed
* A first-come-first-serve booking app

Each construction company operates **independently** and cannot see other companies.

---

## 🏗️ Core Users & Roles

### 1. Super Admin (Platform Owner)

* Owns the SaaS platform
* Manages construction companies (tenants)
* Views platform-level metrics
* Does **not** manage construction work

### 2. Tenant Owner (Construction Company Owner)

* Owns a construction company account
* Creates sites
* Manages internal users
* Views reports

### 3. Admin / Manager

* Approves or rejects site access requests
* Manages contractors
* Ensures compliance

### 4. Staff / Supervisor

* Limited operational access
* View site schedules and access lists

### 5. Contractor (External Vendor)

* External company hired by the construction company
* Uploads compliance documents
* Requests site access for specific dates and time slots

---

## 🔁 High-Level Workflow Overview

1. Construction company signs up (becomes a tenant)
2. Admin creates construction sites
3. Contractors are invited and onboarded
4. Contractors upload compliance documents
5. Contractors request site access (date + time slot)
6. System validates:

   * Document validity
   * Slot capacity
   * Conflicting bookings
7. Admin approves or rejects requests
8. Notifications are sent automatically
9. Dashboards provide operational visibility

---

## 📅 Booking & Approval Workflow

Access to a construction site follows a **strict state machine**:

```
REQUESTED → APPROVED → CONFIRMED
     ↓
  REJECTED
```

### Key Rules

* A booking cannot be confirmed without approval
* Expired documents block approval
* Slot capacity cannot be exceeded
* Duplicate or conflicting bookings are prevented

This ensures **correctness, safety, and traceability**.

---

## 🗂️ Core Domain Entities

* **Tenant** – Construction company
* **User** – Internal company user (Owner / Admin / Staff)
* **Contractor** – External vendor
* **Site** – Physical construction site
* **Document** – Compliance document with expiry
* **Booking** – Site access request

All entities are scoped by `tenantId` to ensure **data isolation**.

---

## 🔐 Security & Authentication

* JWT-based authentication
* Access tokens + refresh token rotation
* Tokens stored in **HttpOnly cookies**
* Role-Based Access Control (RBAC)
* Strict tenant-level authorization checks

Security is treated as a **first-class design concern**, not an afterthought.

---

## ⚙️ Automation & Background Jobs

BuildSafe uses background processing for:

* Document expiry reminders
* Upcoming site access notifications
* Booking cleanup and expiry
* AI insight generation

This keeps the API fast and reliable while handling time-based logic correctly.

---

## 🤖 AI Integration (Safe & Practical)

AI is used only for **operational assistance**, such as:

* Compliance risk summaries
* Expiring document insights
* Site capacity warnings

AI **does not**:

* Make safety decisions
* Approve bookings
* Replace human judgment

This keeps the system realistic and interview-safe.

---

## 🧩 System Design Highlights

This project demonstrates:

* Multi-tenant architecture
* Workflow-driven design (state machines)
* Concurrency & capacity handling
* Async processing & automation
* Secure auth and RBAC
* Scalability-aware architecture

The system is designed as a **modular monolith**, making it easy to scale horizontally or extract services in the future.

---

## 🛠️ Tech Stack

### Frontend

* Next.js
* TypeScript
* Tailwind CSS
* Component-driven UI (modern B2B SaaS style)

### Backend

* Node.js (API-based architecture)
* TypeScript
* REST APIs

### Database

* MongoDB
* Tenant-scoped collections
* Indexed for access patterns

### Infrastructure (Design-Level)

* Dockerized services
* CI/CD-ready
* Object storage (S3-style design)

---

## 🎯 Why This Project Exists

BuildSafe is built to:

* Reflect **real startup problems**
* Demonstrate **engineering maturity**
* Showcase **system design thinking**
* Serve as a **flagship portfolio project** for international job applications

It prioritizes **clarity, correctness, and explainability** over hype.

---

## 🚀 Project Status

This project is under active development.

Planned milestones:

* Database schema finalization
* API implementation
* UI integration
* Automation jobs
* Final polish & documentation

---

## 👤 Author

Developed by **Hari Prasad** as a portfolio project focused on international software engineering roles.

---

> *“BuildSafe is not about managing construction — it’s about managing access, compliance, and operational safety through clean system design.”*
# BuildSafe

**BuildSafe** is a multi-tenant B2B SaaS platform designed for construction companies to manage **site access**, **contractor compliance**, **approval workflows**, and **operational visibility**.

This project is built as a **production-style system**, not a demo or tutorial app. It is intentionally designed to demonstrate **real-world system design**, **security**, and **scalability awareness** expected by international startups (UK / EU / Netherlands).

---

## 📌 Problem Statement

Construction companies manage multiple active sites and work with many **external contractors** (electrical, plumbing, painting, etc.).

In real life, site access and compliance are often handled via:

* WhatsApp messages
* Phone calls
* Excel sheets
* Manual approvals

This leads to:

* Overcrowded sites
* Expired or missing safety documents
* No audit trail
* High safety and compliance risk

**BuildSafe solves this by providing a centralized, workflow-driven system to control who can access a site, when, and under what conditions.**

---

## 🧠 What BuildSafe Is (and Is Not)

### ✅ BuildSafe IS

* A **private internal SaaS platform** for construction companies
* A **site access & compliance management system**
* A **multi-tenant B2B application**
* A **workflow-driven system** (not just CRUD)

### ❌ BuildSafe IS NOT

* A public marketplace
* A tender or bidding platform
* A social feed
* A first-come-first-serve booking app

Each construction company operates **independently** and cannot see other companies.

---

## 🏗️ Core Users & Roles

### 1. Super Admin (Platform Owner)

* Owns the SaaS platform
* Manages construction companies (tenants)
* Views platform-level metrics
* Does **not** manage construction work

### 2. Tenant Owner (Construction Company Owner)

* Owns a construction company account
* Creates sites
* Manages internal users
* Views reports

### 3. Admin / Manager

* Approves or rejects site access requests
* Manages contractors
* Ensures compliance

### 4. Staff / Supervisor

* Limited operational access
* View site schedules and access lists

### 5. Contractor (External Vendor)

* External company hired by the construction company
* Uploads compliance documents
* Requests site access for specific dates and time slots

---

## 🔁 High-Level Workflow Overview

1. Construction company signs up (becomes a tenant)
2. Admin creates construction sites
3. Contractors are invited and onboarded
4. Contractors upload compliance documents
5. Contractors request site access (date + time slot)
6. System validates:

   * Document validity
   * Slot capacity
   * Conflicting bookings
7. Admin approves or rejects requests
8. Notifications are sent automatically
9. Dashboards provide operational visibility

---

## 📅 Booking & Approval Workflow

Access to a construction site follows a **strict state machine**:

```
REQUESTED → APPROVED → CONFIRMED
     ↓
  REJECTED
```

### Key Rules

* A booking cannot be confirmed without approval
* Expired documents block approval
* Slot capacity cannot be exceeded
* Duplicate or conflicting bookings are prevented

This ensures **correctness, safety, and traceability**.

---

## 🗂️ Core Domain Entities

* **Tenant** – Construction company
* **User** – Internal company user (Owner / Admin / Staff)
* **Contractor** – External vendor
* **Site** – Physical construction site
* **Document** – Compliance document with expiry
* **Booking** – Site access request

All entities are scoped by `tenantId` to ensure **data isolation**.

---

## 🔐 Security & Authentication

* JWT-based authentication
* Access tokens + refresh token rotation
* Tokens stored in **HttpOnly cookies**
* Role-Based Access Control (RBAC)
* Strict tenant-level authorization checks

Security is treated as a **first-class design concern**, not an afterthought.

---

## ⚙️ Automation & Background Jobs

BuildSafe uses background processing for:

* Document expiry reminders
* Upcoming site access notifications
* Booking cleanup and expiry
* AI insight generation

This keeps the API fast and reliable while handling time-based logic correctly.

---

## 🤖 AI Integration (Safe & Practical)

AI is used only for **operational assistance**, such as:

* Compliance risk summaries
* Expiring document insights
* Site capacity warnings

AI **does not**:

* Make safety decisions
* Approve bookings
* Replace human judgment

This keeps the system realistic and interview-safe.

---

## 🧩 System Design Highlights

This project demonstrates:

* Multi-tenant architecture
* Workflow-driven design (state machines)
* Concurrency & capacity handling
* Async processing & automation
* Secure auth and RBAC
* Scalability-aware architecture

The system is designed as a **modular monolith**, making it easy to scale horizontally or extract services in the future.

---

## 🛠️ Tech Stack

### Frontend

* Next.js
* TypeScript
* Tailwind CSS
* Component-driven UI (modern B2B SaaS style)

### Backend

* Node.js (API-based architecture)
* TypeScript
* REST APIs

### Database

* MongoDB
* Tenant-scoped collections
* Indexed for access patterns

### Infrastructure (Design-Level)

* Dockerized services
* CI/CD-ready
* Object storage (S3-style design)

---

## 🎯 Why This Project Exists

BuildSafe is built to:

* Reflect **real startup problems**
* Demonstrate **engineering maturity**
* Showcase **system design thinking**
* Serve as a **flagship portfolio project** for international job applications

It prioritizes **clarity, correctness, and explainability** over hype.

---

## 🚀 Project Status

This project is under active development.

Planned milestones:

* Database schema finalization
* API implementation
* UI integration
* Automation jobs
* Final polish & documentation

---

## 👤 Author

Developed by **Hari Prasad** as a portfolio project focused on international software engineering roles.

---

> *“BuildSafe is not about managing construction — it’s about managing access, compliance, and operational safety through clean system design.”*

---

# 🏗️ Project Structure & Tech Stack Documentation

This section documents the **final folder structure**, **technology choices**, and **how different parts of the system communicate**. It is written for interviewers and future maintainers.

---

## 📁 Final Project Structure

```
buildsafe-saas/
├── app/                         # Frontend (Next.js App Router)
│   ├── (auth)/                  # Public auth routes
│   │   └── login/
│   │       └── page.tsx
│   │
│   ├── (super-admin)/           # Super Admin protected routes
│   │   ├── layout.tsx           # Super Admin layout (sidebar + header)
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── companies/
│   │   │   └── page.tsx
│   │   ├── platform-users/
│   │   │   └── page.tsx
│   │   └── settings/
│   │       └── page.tsx
│   │
│   ├── globals.css              # Global styles (Tailwind)
│   └── layout.tsx               # Root application layout
│
├── pages/
│   └── api/                     # Backend APIs (Node.js file-based routing)
│       ├── auth/
│       │   └── login.ts
│       ├── tenants/
│       │   ├── index.ts
│       │   └── [tenantId].ts
│       ├── bookings/
│       │   └── index.ts
│       └── dashboard/
│           └── summary.ts
│
├── src/
│   ├── components/              # Reusable UI & feature components
│   │   ├── ui/                  # Design system (shadcn/ui)
│   │   ├── layout/              # Header, sidebar, app shell
│   │   ├── dashboard/           # Dashboard-specific components
│   │   └── companies/           # Company management components
│   │
│   ├── services/                # Frontend → Backend communication layer
│   │   ├── apiClient.ts         # Centralized HTTP client
│   │   ├── auth.service.ts
│   │   ├── tenant.service.ts
│   │   ├── booking.service.ts
│   │   └── dashboard.service.ts
│   │
│   ├── types/                   # Domain contracts (TypeScript types)
│   │   ├── auth.ts
│   │   ├── tenant.ts
│   │   ├── user.ts
│   │   ├── site.ts
│   │   ├── contractor.ts
│   │   ├── booking.ts
│   │   └── index.ts
│   │
│   ├── hooks/                   # Custom React hooks
│   │   ├── use-auth.ts
│   │   └── use-toast.ts
│   │
│   ├── lib/                     # Shared utilities
│   │   └── utils.ts
│   │
│   └── config/                  # App-level constants & config
│       └── roles.ts
│
├── middleware.ts                # Auth & role-based route protection
├── public/                      # Static assets
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## 🧩 How the System Communicates (Data Flow)

**Example: Super Admin views Construction Companies**

```
Browser
  → app/(super-admin)/companies/page.tsx
    → TenantService.getAll()
      → apiClient (HTTP)
        → GET /api/tenants
          → pages/api/tenants/index.ts
            → Business logic + DB
          ← JSON response
      ← Typed Tenant[] data
  → Rendered in UI components
```

### Key Rules

* UI **never** calls APIs directly
* All API calls go through `services/`
* All data exchanged follows `types/`
* Backend enforces validation and authorization

---

## 🧠 Purpose of Key Layers

### `app/` (Frontend – App Router)

* Page composition and routing
* Server / client components
* No business logic

### `pages/api/` (Backend – Node.js APIs)

* Request handling
* Authentication & RBAC
* Validation and persistence

### `services/`

* API abstraction layer
* Error handling
* Keeps UI framework-agnostic

### `types/`

* Compile-time contracts between frontend and backend
* Improves refactor safety
* NOT runtime validation schemas

---

## 🛠️ Tech Stack Used

### Frontend

* **Next.js (App Router)** – UI framework & routing
* **React 18** – Component-based UI
* **TypeScript** – Type safety
* **Tailwind CSS** – Styling
* **shadcn/ui + Radix UI** – Accessible component system
* **TanStack React Query** – Server state management
* **React Hook Form + Zod** – Forms & validation
* **Recharts** – Dashboards & data visualization

### Backend

* **Next.js Pages API** – Node.js file-based routing
* **TypeScript** – Backend type safety
* **JWT Authentication** – Secure auth flow

### Architecture Principles

* Modular monolith
* Multi-tenant data isolation
* Workflow-driven design
* Security-first approach
* Scalability-aware (horizontal scaling ready)

---

## 🎯 Why This Structure Was Chosen

* Matches real-world startup architectures
* Easy to reason about and debug
* Clear separation of concerns
* Interview-friendly and explainable
* Allows future migration to microservices if needed

---

> *This structure reflects how modern B2B SaaS platforms are built, focusing on clarity, correctness, and long-term maintainability rather than unnecessary complexity.*
