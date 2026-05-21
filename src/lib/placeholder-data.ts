
'use client';

export type User = {
    id: string;
    name: string;
    email: string;
    role: "Student" | "Faculty" | "Admin" | "SuperAdmin" | "Placement Officer" | "Society Head" | "Events Organizer" | "Library Head";
    status: "Active" | "Pending" | "Denied";
    societyName?: string;
    avatar?: string;
    universityId: string;
}

export type University = {
    id: string;
    name: string;
    establishmentYear: string;
    domain: string;
    address: string;
    phone: string;
    email: string;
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
    category: 'Notes' | 'Past Papers' | 'Presentation' | 'Lab Manual' | 'Syllabus' | 'Academic Calendar' | 'Timetable' | 'Forms' | 'Fee Structure';
    uploadedBy: string;
    uploadDate: any; // Allow for server timestamp
    fileUrl: string;
    description: string;
    subject?: string;
    course?: string;
    rating?: number;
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
    members: { [key: string]: 'owner' | 'admin' | 'member' };
}

export type Placement = {
    id?: string,
    title: string,
    company: string,
    location: string,
    type: string,
    postedDate: any,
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
    category: "Academic" | "Cultural" | "Sports" | "Social" | "Workshop" | "Other",
    tags: string[],
    status: "Draft" | "Published" | "Archived",
    capacity?: number,
    creatorId?: string,
}

export type Feedback = {
    id?: string;
    userId: string;
    userName: string;
    rating: number;
    comment: string;
    date: any; // Allow for server timestamp
}
