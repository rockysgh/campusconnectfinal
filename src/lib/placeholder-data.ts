
'use client';

// This file is intentionally left blank. 
// All data is now being fetched from and managed by Firebase Firestore.

import type { User as FirebaseUser } from 'firebase/auth';

export type User = {
    id: string;
    name: string;
    email: string;
    role: "Student" | "Faculty" | "Admin" | "Placement Officer" | "Society Head" | "Events Organizer" | "Library Head";
    status: "Active" | "Pending" | "Denied";
    societyName?: string;
    avatar?: string;
}

export type Ticket = {
    id?: string;
    title: string;
    studentName: string;
    studentId: string;
    category: string;
    status: 'Open' | 'In Progress' | 'Closed';
    submitted: any; // Allow for server timestamp
    description: string;
}

export type Resource = {
    id?: string;
    title: string;
    type: 'Study Material' | 'Official Document';
    category: 'Notes' | 'Past Papers' | 'Syllabus' | 'Academic Calendar' | 'Forms' | 'Fee Structure';
    uploadedBy: string;
    uploadDate: any; // Allow for server timestamp
    fileUrl: string;
    description: string;
}

export type Announcement = {
  id?: string;
  title: string;
  category: "Academic" | "Placements" | "General" | "Urgent";
  date: any; // Allow for server timestamp
  content: string;
}

export type Society = {
    id: string,
    name: string,
    logoUrl: string,
    logoHint: string,
    description: string,
    memberCount: number,
}

export type Job = {
    id: string,
    title: string,
    company: string,
    logoUrl: string,
    logoHint: string,
    location: string,
    type: string,
    department: string,
    postedDate: string,
}

export type Event = {
    id?: string,
    title: string,
    society: string,
    date: any, // Allow for server timestamp
    location: string,
    isVirtual: boolean,
    virtualLink?: string,
    price: number,
    imageUrl: string,
    imageHint: string,
    description: string,
}
