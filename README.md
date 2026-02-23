# Campus Connect - Firebase Studio Project

Campus Connect is a comprehensive university management application designed with a role-based architecture to serve students, faculty, and administrators. 

> **Developer Note**: This project is currently a functional prototype. Below is a breakdown of what is fully implemented versus what is simulated for demonstration.

---

## 🚀 Fully Functional (Real Data in Firestore)

These features use real-time Firebase Authentication and Firestore database logic.

*   **Role-Based Access Control**: Secure login flow that fetches roles from Firestore and redirects users to one of 7 unique dashboards (Student, Faculty, Admin, etc.).
*   **User Management (Admin)**: Full CRUD for campus accounts, including role assignment and status (Active/Pending/Denied) approval flow.
*   **Event Management**: 
    *   Creation of campus-wide and society-specific events.
    *   Student registration flow with real-time capacity tracking.
    *   Manual attendance management for organizers.
*   **Societies & Clubs**: 
    *   Dynamic society profile initialization for Society Heads.
    *   "Join Society" logic that updates membership maps and counts.
*   **Announcements**: Campus-wide broadcast system where Admins and Faculty can publish real-time updates.
*   **Support System**: Students can submit real tickets; Admins can view, edit, and resolve them.
*   **Profile Settings**: Update personal details (name, email, avatar) with immediate sync across the app.
*   **Feedback & Ratings**: Real post-event feedback submission for registered attendees and oversight for organizers.

---

## 🛠️ Prototype Simulations (UI & Mock Logic)

These features look and feel real but use placeholder logic or static data for demonstration purposes.

*   **Digital Tickets & QR Check-in**: Students see a unique "Digital Ticket" with a QR code. However, the "QR Scanner" for organizers is a **simulation button** that marks attendance manually rather than using a live camera feed.
*   **Resource Center Files**: While you can "upload" and categorize resources in the database, the **Download** link points to a dummy PDF. (Requires Firebase Cloud Storage integration for real file hosting).
*   **Organizer Analytics**: Charts and graphs on the dashboards use **static mock data** to demonstrate the layout. (Requires Firestore aggregation queries to be fully dynamic).
*   **Placement Hub Applications**: The "Apply Now" button for jobs triggers a success notification but does not yet create a registration record in the database.
*   **Notifications**: The notification bell shows a hardcoded list of demo alerts.

---

## 🧭 Navigation & Access Guide

| Role | Navigation Menu | Primary Responsibility |
| :--- | :--- | :--- |
| **Student** | Events, Societies, Jobs, News, Resources, Support | Engaging with campus life and resources. |
| **Faculty** | Courses, Students, News, Events, Queries, Resources | Academic management and student interaction. |
| **Admin** | Users, News, Support, Analytics, Settings | System-wide moderation and user management. |
| **Society Head** | Society Dashboard, Members, Club Events | Leading and growing student organizations. |
| **Events Organizer**| Global Events, Registrations, Analytics | Organizing large-scale campus activities. |
| **Placement Officer**| Job Postings, Applicants, Company Relations | Driving student career success. |
| **Library Head** | Catalog, Resources, Overdue Tracking | Managing the university's knowledge base. |

## 🛠 Tech Stack

*   **Framework**: Next.js 15 (App Router)
*   **Backend**: Firebase (Auth & Firestore)
*   **UI**: Tailwind CSS + ShadCN UI + Lucide Icons
*   **AI**: Genkit (Generative AI flows)
