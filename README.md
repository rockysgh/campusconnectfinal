
# Campus Connect - University Management Portal

Campus Connect is a comprehensive, role-based university management application built with Next.js 15 and Firebase. It centralizes academic, social, and professional activities for students, faculty, and administrators.

---

## 🚀 Fully Functional (Real Data in Firestore)

These features use real-time Firebase Authentication and Firestore database logic.

*   **Role-Based Access Control (RBAC)**: Secure login flow that fetches roles from Firestore and redirects users to unique dashboards.
*   **Dynamic Analytics**: Dashboard charts (Event Category Trends, Job Applicants) use real Firestore aggregation logic.
*   **Event Management**: Full lifecycle from creation (Draft/Published) to student registration and attendance tracking.
*   **Placement Hub**: Real-time job applications and applicant tracking for Placement Officers.
*   **Resource Center**: Metadata management and UI architecture for academic file sharing and official documents.
*   **Societies & Clubs**: Dynamic membership management with real-time member counts.
*   **Support System**: Student ticket submission and administrative resolution workflow.

---

## 🧭 Navigation & Access Guide

To access the portal, you must first sign up. All new accounts default to the `Student` role. To test other roles, you must manually update the `role` field in your Firestore `users` collection.

| Role | Dashboard Path | Primary Responsibility |
| :--- | :--- | :--- |
| **Student** | `/dashboard` | Engaging with campus life, events, and resources. |
| **Faculty** | `/faculty-dashboard` | Academic management and student query resolution. |
| **Admin** | `/admin-dashboard` | System-wide moderation, user approvals, and news. |
| **SuperAdmin** | `/super-admin-dashboard`| System health, university details, and emergency alerts. |
| **Placement Officer**| `/placement-officer-dashboard`| Job market oversight and applicant tracking. |
| **Society Head** | `/society-head-dashboard` | Leading and growing student organizations. |
| **Events Organizer** | `/events-organizer-dashboard`| Global activity planning and registration analytics. |
| **Library Head** | `/library-head-dashboard` | Digital resource catalog curation and metrics. |

For a detailed step-by-step on role testing, see [docs/ACCESS_GUIDE.md](./docs/ACCESS_GUIDE.md).

## 🛠 Tech Stack

*   **Framework**: Next.js 15 (App Router)
*   **Backend**: Firebase (Auth & Firestore)
*   **UI**: Tailwind CSS + ShadCN UI + Lucide Icons
*   **AI**: Genkit (Generative AI flows)

## 📁 Project Structure

*   `src/app`: Next.js App Router pages and layouts.
*   `src/components`: Reusable UI components (ShadCN).
*   `src/firebase`: Firebase configuration and custom hooks.
*   `docs`: Project documentation (PRD, Roles, Access Guide).
