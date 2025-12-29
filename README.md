# Campus Connect - Firebase Studio Project

This project is a comprehensive university management application called "Campus Connect," built within Firebase Studio. It provides a central hub for students, faculty, and administrators to manage events, societies, placements, and more.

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
