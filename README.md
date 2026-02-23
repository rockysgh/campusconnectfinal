# Campus Connect - Firebase Studio Project

This project is a comprehensive university management application called "Campus Connect," built within Firebase Studio. It provides a central hub for students, faculty, and administrators to manage events, societies, placements, and more.

## Core Features

Campus Connect is designed with a role-based architecture to serve the entire university community.

*   **Event Management**: Role-based creation and management. Students register for digital tickets, while organizers track attendance and analyze feedback.
*   **Societies & Clubs**: A central directory. Society Heads manage their own profiles, members, and exclusive events.
*   **Placement Hub**: Dedicated portal for career growth. Placement Officers post jobs, and students apply directly.
*   **Announcements**: Campus-wide broadcast system with "Urgent" alert capabilities for Administrators.
*   **Resource Center**: Digital library for study materials (Faculty-managed) and official documents (Library Head-managed).
*   **Support System**: Integrated help desk with routing (e.g., Academic queries go to Faculty, Technical to Admin).
*   **Role-Based Dashboards**: Every user (Student, Faculty, Admin, etc.) has a unique dashboard tailored to their specific data needs.

## Navigation & Access

| Role | Navigation Menu | Primary Responsibility |
| :--- | :--- | :--- |
| **Student** | Events, Societies, Jobs, News, Resources, Support | Engaging with campus life and resources. |
| **Faculty** | Courses, Students, News, Events, Queries, Resources | Academic management and student interaction. |
| **Admin** | Users, News, Support, Analytics, Settings | System-wide moderation and user management. |
| **Society Head** | Society Dashboard, Members, Club Events | Leading and growing student organizations. |
| **Events Organizer**| Global Events, Registrations, Analytics | Organizing large-scale campus activities. |
| **Placement Officer**| Job Postings, Applicants, Company Relations | Driving student career success. |
| **Library Head** | Catalog, Resources, Overdue Tracking | Managing the university's knowledge base. |

## Tech Stack

*   **Framework**: Next.js 15 (App Router)
*   **Backend**: Firebase (Auth & Firestore)
*   **UI**: Tailwind CSS + ShadCN UI
*   **Icons**: Lucide React
*   **AI**: Genkit (Generative AI flows)
