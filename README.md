
# Campus Connect - Firebase Studio Project

Campus Connect is a comprehensive university management application designed with a role-based architecture to serve students, faculty, and administrators. 

---

## 🚀 Fully Functional (Real Data in Firestore)

These features use real-time Firebase Authentication and Firestore database logic.

*   **Role-Based Access Control**: Secure login flow that fetches roles from Firestore and redirects users to unique dashboards.
*   **Dynamic Analytics**: Dashboard charts (Event Registrations, Job Applicants) use real Firestore aggregation logic.
*   **Event Management**: Creation, registration, and attendance tracking for campus activities.
*   **Placement Hub**: Real-time job applications and applicant tracking for officers.
*   **Resource Center**: Metadata management and UI architecture for academic file sharing.
*   **Societies & Clubs**: Dynamic membership management and real-time member counts.
*   **Support System**: Student ticket submission and administrative resolution lifecycle.

---

## 🧭 Navigation & Access Guide

To access the portal, you must first sign up. To test roles other than "Student", you must manually update your `role` in the Firestore `users` collection.

| Role | Dashboard Path | Primary Responsibility |
| :--- | :--- | :--- |
| **Student** | `/dashboard` | Engaging with campus life and registering for events. |
| **Faculty** | `/faculty-dashboard` | Academic management and student query resolution. |
| **Admin** | `/admin-dashboard` | System-wide moderation, user approvals, and news. |
| **Placement** | `/placement-officer-dashboard`| Job market oversight and applicant tracking. |
| **Society Head** | `/society-head-dashboard` | Leading and growing student organizations. |
| **Events Organizer**| `/events-organizer-dashboard`| Campus activity planning and registration analytics. |
| **Library Head** | `/library-head-dashboard` | Digital resource catalog curation and metrics. |

For detailed instructions, see [docs/ACCESS_GUIDE.md](./docs/ACCESS_GUIDE.md).

## 🛠 Tech Stack

*   **Framework**: Next.js 15 (App Router)
*   **Backend**: Firebase (Auth & Firestore)
*   **UI**: Tailwind CSS + ShadCN UI + Lucide Icons
*   **AI**: Genkit (Generative AI flows)
