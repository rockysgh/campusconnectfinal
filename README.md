# Campus Connect - Firebase Studio Project

This project is a comprehensive university management application called "Campus Connect," built within Firebase Studio. It provides a central hub for students, faculty, and administrators to manage events, societies, placements, and more.

## Core Features

Campus Connect is designed with a role-based architecture to serve the entire university community.

*   **Event Management**: Students can discover, register for, and get digital tickets for campus events. Authorized staff (like Society Heads or Event Organizers) can create and manage events.
*   **Societies & Clubs**: A central directory for all student-run organizations. Students can explore clubs, and Society Heads can manage their own society profiles, members, and events.
*   **Placement Hub**: A dedicated portal for students to find job opportunities and internships. Placement Officers can post and manage listings.
*   **Announcements**: A campus-wide broadcast system for important updates. Administrators can post announcements, which are then visible to all students.
*   **Resource Center**: A digital library for accessing study materials, official documents like academic calendars, and other important files.
*   **Support System**: An integrated help desk where students can raise support tickets for academic, technical, or general queries, which are then routed to the appropriate department.
*   **Role-Based Dashboards**: Each user role (Student, Faculty, Admin, Society Head, etc.) gets a personalized dashboard tailored to their specific needs and permissions.
*   **Secure Authentication**: Handles user sign-up, login, password reset, and email verification, ensuring secure access to the platform.

## Tech Stack

This application is built with a modern, full-stack TypeScript architecture. Below is a clear breakdown of the primary languages, frameworks, and libraries used.

### Core Technologies

*   **Language: [TypeScript](https://www.typescriptlang.org/)**
    *   The entire application, both frontend and backend logic, is written in TypeScript. This provides strong typing, improved code quality, and better developer tooling.

*   **Framework: [Next.js](https://nextjs.org/) (with React)**
    *   Next.js is the React framework used for building the user interface. We utilize its App Router for optimized routing, Server Components for performance, and Server Actions for data mutations.

### Backend & Database

*   **Backend-as-a-Service (BaaS): [Firebase](https://firebase.google.com/)**
    *   **Firestore**: A NoSQL, document-based database used for all data storage, including user profiles, events, announcements, and more. Data access is secured with Firestore Security Rules.
    *   **Firebase Authentication**: Manages all user authentication, supporting sign-up, login, password reset, and email verification.

### UI & Styling

*   **CSS Framework: [Tailwind CSS](https://tailwindcss.com/)**
    *   A utility-first CSS framework used for all styling. It allows for rapid development of custom designs directly in the markup.

*   **Component Library: [ShadCN UI](https://ui.shadcn.com/)**
    *   A collection of beautifully designed and accessible React components built on top of Tailwind CSS. This is used for all UI elements like buttons, cards, forms, and dialogs.

*   **Icons: [Lucide React](https://lucide.dev/)**
    *   Provides a clean and consistent set of icons used throughout the application.

### AI & Generative Features

*   **AI Toolkit: [Genkit](https://firebase.google.com/docs/genkit)**
    *   A Google-built, open-source framework for building production-ready AI-powered features. It is used to integrate with large language models (LLMs) for potential generative AI capabilities.
