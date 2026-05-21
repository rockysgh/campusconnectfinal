
# Campus Connect - Firebase Studio Project

Campus Connect is a comprehensive university management application designed with a role-based architecture to serve students, faculty, and administrators. 

---

## 🚀 Fully Functional (Real Data in Firestore)

These features use real-time Firebase Authentication and Firestore database logic.

*   **Role-Based Access Control**: Secure login flow that fetches roles from Firestore and redirects users to unique dashboards.
*   **Event Management**: 
    *   Creation of events with real-time visibility.
    *   Real student registration and manual attendance management.
*   **Placement Hub Tracking**: Real "Apply Now" records created in Firestore for jobs and internships.
*   **Dynamic Analytics**: Dashboard charts (Event Registrations, Job Applicants) use real Firestore aggregation logic.
*   **Societies & Clubs**: Dynamic membership maps and real-time member counts.
*   **Announcements**: Campus-wide broadcast system with real-time updates.
*   **Support System**: Student ticket submission and admin lifecycle management.
*   **Resource Center**: Metadata management and UI architecture for file uploads.

---

## 🛠️ Prototype Simulations (UI & Mock Logic)

These features look and feel real but use placeholder logic or static data for demonstration purposes.

*   **Real File Storage**: While metadata is real, files currently point to dummy URLs. (Requires Firebase Storage rules setup).
*   **Digital Tickets & QR Check-in**: Students see unique tickets, but the "Scanner" marks attendance manually rather than using a camera feed.
*   **Notifications**: The notification bell shows a simulated list of alerts.

---

## 🧭 Navigation & Access Guide

| Role | Primary Responsibility |
| :--- | :--- |
| **Student** | Engaging with campus life, registering for events, and career prep. |
| **Faculty** | Academic management, student interaction, and resource sharing. |
| **Admin** | System-wide moderation, user approvals, and emergency alerts. |
| **Placement Officer**| Job market oversight and application tracking. |
| **Society Head** | Leading and growing student organizations. |
| **Events Organizer**| Large-scale campus activity planning and registration analytics. |
| **Library Head** | Digital resource catalog curation and health metrics. |

## 🛠 Tech Stack

*   **Framework**: Next.js 15 (App Router)
*   **Backend**: Firebase (Auth & Firestore)
*   **UI**: Tailwind CSS + ShadCN UI + Lucide Icons
*   **AI**: Genkit (Generative AI flows)
