# ✈️ TravelOps — Travel Agency Operations Workspace

**A modern, responsive operations workspace built for travel agencies to manage clients, visa applications, document reviews, and team workflows — all in one place.**

TravelOps provides a centralized, role-aware dashboard with dedicated experiences for Agency Owners and Processing Officers, helping teams organize their daily operations more efficiently.

---

## ✨ Features at a Glance

### 📊 Agency Owner Dashboard
- Interactive KPI cards for key business metrics.
- Application trend visualization.
- Recent activity and business updates.
- Upcoming deadlines and priority tasks.

### 👥 Client Management
- Centralized client directory.
- Search and client-type filtering.
- Detailed client profile panel.
- Organized client information.

### 🛂 Visa Application Management
- Application listing with search and status filters.
- Visual application progress tracking.
- Document checklists and application timelines.
- Application status advancement.

### 📁 Document Management
- Document center with folder navigation.
- Document search and detailed file information.
- Explicitly assigned officer documents.
- Editable role-based permission matrix.

### ✅ Task Management
- List and Kanban board views.
- Task details with assignee and priority.
- Due dates and subtasks.
- Dedicated task detail drawer.

### 🔐 Role-Based Workspace
- Switch between Agency Owner and Processing Officer previews.
- Officer access limited to explicitly assigned cases and documents.
- Document review actions:
  - Approve documents.
  - Reject documents.
  - Request corrections.
- Restricted-access state for the client directory.

### 📱 Responsive Experience
- Responsive sidebar navigation.
- Optimized desktop, tablet, and mobile layouts.
- Reusable UI components.
- Dialogs, drawers, tables, and cards.
- Loading, empty, toast feedback, and restricted-access states.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Static TypeScript Data | Demo data management |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 20 or newer
- npm

### Installation

**1. Clone the repository**

```bash
git clone <repository-url>
```

**2. Navigate to the project directory**

```bash
cd travelops-frontend
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open your browser and visit:

**http://localhost:3000**

---

## 🧪 Build & Quality Checks

Run the following commands to verify the project:

```bash
# Production build
npm run build

# Code linting
npm run lint

# TypeScript type checking
npm run typecheck
```

---

## 📂 Project Structure

```text
src/
├── app/          
│   └── Next.js App Router, metadata, and global styles
│
├── components/   
│   └── Workspace shell, reusable UI primitives, and icons
│
├── data/         
│   └── Typed static demo records
│
└── lib/          
    └── Shared utility functions and helpers
```

---

## 🔎 Data & Access Architecture

- All records are realistic demo data stored in TypeScript files.
- User interactions update local component state or display demo feedback. No data is persisted.
- The role switcher is a UI presentation feature, not a real authentication system.
- Production implementation requires server-side tenant isolation and assignment-based authorization for every request.
- Officer cases are filtered by explicit assignment rather than country.
- The sample implementation uses a single officer identity: **Mei Chen**.
- Document permission controls demonstrate the interface only and do not modify actual server permissions.
- The assessment references a design reference, but the supplied PDF does not contain a separate mockup image. The implementation therefore follows a clean SaaS CRM visual system based on the written requirements.

---

## 🗺️ Future Improvements

Potential enhancements for a production-ready implementation:

- [ ] Integrate authenticated agency and officer APIs.
- [ ] Implement server-side tenant and assignment authorization.
- [ ] Add persistent client, task, application, and permission management.
- [ ] Implement form validation and confirmation flows.
- [ ] Integrate secure document storage and file uploads.
- [ ] Add document replacement and secure download functionality.
- [ ] Implement drag-and-drop Kanban functionality.
- [ ] Add calendar integration and audit logs.
- [ ] Introduce notifications and workflow automation.
- [ ] Add automated component and end-to-end testing.

---

## 🌐 Deployment

TravelOps can be deployed to **Vercel** or any platform that supports Next.js.

1. Push the project to a Git repository.
2. Import the repository into Vercel.
3. Use the default build command:

   ```bash
   npm run build
   ```

4. Configure environment variables when backend integration is introduced.
5. Deploy your application.

---

## ⚠️ Important Note

TravelOps is currently a **frontend-only demonstration project**.

Authentication, backend APIs, database persistence, and actual document permission enforcement are not implemented. The role switcher and permission controls are intended for demonstrating the user interface and workflows.

---

<p align="center">
  Built with ❤️ using Next.js and TypeScript.
</p>