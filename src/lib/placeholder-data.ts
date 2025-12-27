
'use client';

import { collection, doc, setDoc, getDocs, deleteDoc, writeBatch } from 'firebase/firestore';
import { db } from '@/firebase'; // Assuming db is your exported firestore instance

// This file is now intended for one-time data seeding.
// Be cautious running these functions as they will overwrite existing data.

export type User = {
    id: string;
    name: string;
    email: string;
    role: "Student" | "Faculty" | "Admin" | "Placement Officer" | "Society Head" | "Events Organizer" | "Library Head";
    status: "Active" | "Pending" | "Denied";
    societyName?: string;
}

export type Ticket = {
    id: string;
    title: string;
    student: string;
    studentId: string;
    category: string;
    status: 'Open' | 'In Progress' | 'Closed';
    submitted: Date;
    description: string;
}

export type Resource = {
    id: string;
    title: string;
    type: 'Study Material' | 'Official Document';
    category: 'Notes' | 'Past Papers' | 'Syllabus' | 'Academic Calendar' | 'Forms' | 'Fee Structure';
    uploadedBy: string;
    uploadDate: Date;
    fileUrl: string;
    description: string;
}

export type Announcement = {
  id: string;
  title: string;
  category: "Academic" | "Placements" | "General" | "Urgent";
  date: string;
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
    id: string,
    title: string,
    society: string,
    date: string,
    location: string,
    isVirtual: boolean,
    virtualLink?: string,
    price: number,
    imageUrl: string,
    imageHint: string,
    description: string,
}

export const users: Omit<User, 'id'>[] = [
    { name: "Sagar Ruhil", email: "student@example.com", role: "Student", status: "Active" },
    { name: "Jane Smith", email: "faculty@example.com", role: "Faculty", status: "Active" },
    { name: "Admin User", email: "admin@example.com", role: "Admin", status: "Active" },
    { name: "Peter Jones", email: "placement@example.com", role: "Placement Officer", status: "Active" },
    { name: "Mary Williams", email: "society@example.com", role: "Society Head", status: "Active", societyName: "Debate Society" },
    { name: "David Brown", email: "events@example.com", role: "Events Organizer", status: "Active" },
    { name: "Susan Davis", email: "library@example.com", role: "Library Head", status: "Active" },
    { name: "Emily White", email: "emily.white@example.com", role: "Student", status: "Pending" },
    { name: "Michael Green", email: "michael.green@example.com", role: "Faculty", status: "Pending" },
];

export const events: Omit<Event, 'id'>[] = [
  { title: "Annual Tech Summit 2024", society: "Tech Club", date: "2024-10-26T10:00:00.000Z", location: "Main Auditorium", isVirtual: false, price: 0, imageUrl: "https://picsum.photos/seed/event2/600/400", imageHint: "tech conference", description: "Join us for the biggest tech event of the year, featuring talks from industry leaders and hands-on workshops." },
  { title: "Inter-College Music Fest", society: "Music Society", date: "2024-11-15T18:00:00.000Z", location: "College Grounds", isVirtual: false, price: 15, imageUrl: "https://picsum.photos/seed/event1/600/400", imageHint: "music festival", description: "A night of amazing music from bands across various colleges. Food, fun, and unforgettable performances await!" },
  { title: "Virtual Hackathon: Code for Good", society: "Coding Club", date: "2024-11-01T09:00:00.000Z", location: "Online", isVirtual: true, virtualLink: "https://zoom.us/j/1234567890", price: 0, imageUrl: "https://picsum.photos/seed/event4/600/400", imageHint: "code laptop", description: "A 24-hour virtual hackathon focused on building solutions for social good. Prizes and glory await the best projects." },
  { title: "Modern Art Exhibition", society: "Art & Photography Club", date: "2024-10-29T11:00:00.000Z", location: "Exhibition Hall", isVirtual: false, price: 5, imageUrl: "https://picsum.photos/seed/event3/600/400", imageHint: "art exhibition", description: "Explore a stunning collection of modern art from talented student artists. All proceeds go to charity." },
];

export const societies: Omit<Society, 'id'>[] = [
  { name: "Tech Club", logoUrl: "https://picsum.photos/seed/society1/200/200", logoHint: "tech logo", description: "A community for tech enthusiasts to learn, build, and innovate. We host workshops, tech talks, and hackathons.", memberCount: 150 },
  { name: "Debate Society", logoUrl: "https://picsum.photos/seed/society2/200/200", logoHint: "debate logo", description: "Hone your public speaking and argumentation skills. We participate in national and international debate competitions.", memberCount: 75 },
  { name: "Music Society", logoUrl: "https://picsum.photos/seed/society3/200/200", logoHint: "music notes", description: "For all the singers, instrumentalists, and music lovers. We organize jam sessions, concerts, and music theory classes.", memberCount: 200 },
  { name: "Art & Photography Club", logoUrl: "https://picsum.photos/seed/society4/200/200", logoHint: "camera paint", description: "Capture moments and create masterpieces. Join us for photo walks, art workshops, and gallery visits.", memberCount: 120 },
];

export const jobs: Omit<Job, 'id'>[] = [
    { title: "Software Engineer Intern", company: "Innovate Inc.", logoUrl: "https://picsum.photos/seed/company1/200/200", logoHint: "company logo", location: "Remote", type: "Internship", department: "Engineering", postedDate: "2024-10-15T00:00:00.000Z" },
    { title: "Product Manager", company: "Solutions Co.", logoUrl: "https://picsum.photos/seed/company2/200/200", logoHint: "company logo", location: "New York, NY", type: "Full-time", department: "Product", postedDate: "2024-10-12T00:00:00.000Z" },
    { title: "Data Analyst", company: "DataDriven", logoUrl: "https://picsum.photos/seed/company3/200/200", logoHint: "data chart", location: "San Francisco, CA", type: "Full-time", department: "Analytics", postedDate: "2024-10-10T00:00:00.000Z" },
    { title: "Marketing Intern", company: "Growth Gurus", logoUrl: "https://picsum.photos/seed/company4/200/200", logoHint: "marketing chart", location: "Remote", type: "Internship", department: "Marketing", postedDate: "2024-10-14T00:00:00.000Z" },
];

export const announcements: Omit<Announcement, 'id'>[] = [
    { title: "Mid-Term Examination Schedule", category: "Academic", date: "2024-10-10T00:00:00.000Z", content: "The schedule for the upcoming mid-term examinations has been released. Please check the student portal for details." },
    { title: "Campus Placement Drive: Innovate Inc.", category: "Placements", date: "2024-10-08T00:00:00.000Z", content: "Innovate Inc. will be conducting a recruitment drive for final year students on October 20th. Interested students must register by October 18th." },
    { title: "Library Closure for Maintenance", category: "General", date: "2024-10-05T00:00:00.000Z", content: "The central library will be closed on October 12th and 13th for annual maintenance. We apologize for the inconvenience." },
    { title: 'Emergency Water Shutdown', category: 'Urgent', date: new Date().toISOString(), content: 'There will be an emergency water shutdown in the engineering block from 2 PM to 4 PM today due to unforeseen maintenance.' }
];

export const resources: Omit<Resource, 'id'>[] = [
    { title: "Data Structures & Algorithms Notes", type: "Study Material", category: "Notes", uploadedBy: "Prof. Jane Smith", uploadDate: new Date("2024-09-15"), fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", description: "Complete lecture notes for the CS301 course, covering all topics from arrays to graphs." },
    { title: "Fall 2023 Mid-Term Papers", type: "Study Material", category: "Past Papers", uploadedBy: "Library Admin", uploadDate: new Date("2024-09-20"), fileUrl: "https://www.africau.edu/images/default/sample.pdf", description: "Collection of mid-term question papers from the previous year for all major departments." },
    { title: "Academic Calendar 2024-2025", type: "Official Document", category: "Academic Calendar", uploadedBy: "Admin Office", uploadDate: new Date("2024-08-01"), fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", description: "Official academic calendar including term dates, holidays, and examination periods." },
    { title: "Undergraduate Syllabus (2024)", type: "Official Document", category: "Syllabus", uploadedBy: "Admin Office", uploadDate: new Date("2024-08-10"), fileUrl: "https://www.africau.edu/images/default/sample.pdf", description: "The complete and updated syllabus for all undergraduate courses for the academic year 2024." },
    { title: "Hostel Application Form", type: "Official Document", category: "Forms", uploadedBy: "Student Affairs", uploadDate: new Date("2024-08-05"), fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", description: "Application form for students seeking on-campus hostel accommodation." },
    { title: "Tuition Fee Structure 2024", type: "Official Document", category: "Fee Structure", uploadedBy: "Finance Department", uploadDate: new Date("2024-07-25"), fileUrl: "https://www.africau.edu/images/default/sample.pdf", description: "Detailed breakdown of the tuition and other fees for all programs for the 2024 academic year." }
];

export const tickets: Omit<Ticket, 'id'| 'studentId'>[] = [
    { title: 'Library Fine Dispute', category: 'Library', status: 'In Progress', submitted: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), student: "Sagar Ruhil", description: "I returned a book on time but I was still charged a late fee." },
    { title: 'Cannot access course materials', category: 'Academic', status: 'Open', submitted: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), student: "Emily White", description: "The link for the CS101 course materials is broken." },
    { title: 'WiFi Connectivity Issue', category: 'Technical', status: 'Closed', submitted: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), student: 'Alex Doe', description: 'The WiFi in the engineering block is very slow.' },
    { title: 'Grade discrepancy in CS101', category: 'Academic', status: 'Open', submitted: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), student: "Michael Green", description: "My midterm grade is showing as 75 but it should be 85." },
    { title: 'Reimbursement for event supplies', category: 'Finance', status: 'Open', submitted: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), student: "Sagar Ruhil", description: "Requesting reimbursement for supplies purchased for the Tech Summit." },
]

export async function seedDatabase(db: any) {
    console.log("Starting to seed database...");

    const seedJobs = jobs.map(job => setDoc(doc(db, "jobs", `job-${Date.now()}-${Math.random()}`), job));
    const seedSocieties = societies.map(society => setDoc(doc(db, "societies", `soc-${Date.now()}-${Math.random()}`), society));
    const seedAnnouncements = announcements.map(announcement => setDoc(doc(db, "announcements", `ann-${Date.now()}-${Math.random()}`), announcement));
    const seedResources = resources.map(resource => setDoc(doc(db, "resources", `res-${Date.now()}-${Math.random()}`), resource));
    const seedEvents = events.map(event => setDoc(doc(db, "events", `evt-${Date.now()}-${Math.random()}`), event));

    await Promise.all([
        ...seedJobs,
        ...seedSocieties,
        ...seedAnnouncements,
        ...seedResources,
        ...seedEvents,
    ]);

    console.log("Database seeded successfully!");
}

export async function clearDatabase(db: any) {
    console.log("Starting to clear database...");

    const collections = ["users", "events", "societies", "jobs", "announcements", "resources", "tickets"];
    const batch = writeBatch(db);

    for (const col of collections) {
        const snapshot = await getDocs(collection(db, col));
        snapshot.docs.forEach(doc => {
            batch.delete(doc.ref);
        });
    }

    await batch.commit();
    console.log("Database cleared successfully!");
}

// You can add a simple UI in one of your components to trigger these, for example:
// <Button onClick={() => seedDatabase(db)}>Seed Database</Button>
// <Button variant="destructive" onClick={() => clearDatabase(db)}>Clear Database</Button>
