
'use client';

import { collection, doc, setDoc, getDocs, writeBatch, Firestore } from 'firebase/firestore';

// This file is now intended for one-time data seeding.
// Be cautious running these functions as they will overwrite existing data.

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
    id: string;
    title: string;
    student: string;
    studentId?: string;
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

export const user: Omit<User, 'id' | 'role' | 'status'> = {
    name: "Sagar Ruhil",
    email: "sagar.ruhil@example.com",
    avatar: "https://picsum.photos/seed/user1/100/100"
}

export let users: User[] = [
    { id: "usr-1", name: "Sagar Ruhil", email: "student@example.com", role: "Student", status: "Active", avatar: "https://picsum.photos/seed/user1/100/100" },
    { id: "usr-2", name: "Jane Smith", email: "faculty@example.com", role: "Faculty", status: "Active", avatar: "https://picsum.photos/seed/user2/100/100" },
    { id: "usr-3", name: "Admin User", email: "admin@example.com", role: "Admin", status: "Active", avatar: "https://picsum.photos/seed/user3/100/100" },
    { id: "usr-4", name: "Peter Jones", email: "placement@example.com", role: "Placement Officer", status: "Active", avatar: "https://picsum.photos/seed/user4/100/100" },
    { id: "usr-5", name: "Mary Williams", email: "society@example.com", role: "Society Head", status: "Active", societyName: "Debate Society", avatar: "https://picsum.photos/seed/user5/100/100" },
    { id: "usr-6", name: "David Brown", email: "events@example.com", role: "Events Organizer", status: "Active", avatar: "https://picsum.photos/seed/user6/100/100" },
    { id: "usr-7", name: "Susan Davis", email: "library@example.com", role: "Library Head", status: "Active", avatar: "https://picsum.photos/seed/user7/100/100" },
];

export let pendingUsers: User[] = [
    { id: "usr-8", name: "Emily White", email: "emily.white@example.com", role: "Student", status: "Pending", avatar: "https://picsum.photos/seed/user8/100/100" },
    { id: "usr-9", name: "Michael Green", email: "michael.green@example.com", role: "Faculty", status: "Pending", avatar: "https://picsum.photos/seed/user9/100/100" },
]

export let events: Event[] = [
  { id: "evt-1", title: "Annual Tech Summit 2024", society: "Tech Club", date: "2024-10-26T10:00:00.000Z", location: "Main Auditorium", isVirtual: false, price: 0, imageUrl: "https://picsum.photos/seed/event2/600/400", imageHint: "tech conference", description: "Join us for the biggest tech event of the year, featuring talks from industry leaders and hands-on workshops." },
  { id: "evt-2", title: "Inter-College Music Fest", society: "Music Society", date: "2024-11-15T18:00:00.000Z", location: "College Grounds", isVirtual: false, price: 15, imageUrl: "https://picsum.photos/seed/event1/600/400", imageHint: "music festival", description: "A night of amazing music from bands across various colleges. Food, fun, and unforgettable performances await!" },
  { id: "evt-3", title: "Virtual Hackathon: Code for Good", society: "Coding Club", date: "2024-11-01T09:00:00.000Z", location: "Online", isVirtual: true, virtualLink: "https://zoom.us/j/1234567890", price: 0, imageUrl: "https://picsum.photos/seed/event4/600/400", imageHint: "code laptop", description: "A 24-hour virtual hackathon focused on building solutions for social good. Prizes and glory await the best projects." },
  { id: "evt-4", title: "Modern Art Exhibition", society: "Art & Photography Club", date: "2024-10-29T11:00:00.000Z", location: "Exhibition Hall", isVirtual: false, price: 5, imageUrl: "https://picsum.photos/seed/event3/600/400", imageHint: "art exhibition", description: "Explore a stunning collection of modern art from talented student artists. All proceeds go to charity." },
];

export let societies: Society[] = [
  { id: "soc-1", name: "Tech Club", logoUrl: "https://picsum.photos/seed/society1/200/200", logoHint: "tech logo", description: "A community for tech enthusiasts to learn, build, and innovate. We host workshops, tech talks, and hackathons.", memberCount: 150 },
  { id: "soc-2", name: "Debate Society", logoUrl: "https://picsum.photos/seed/society2/200/200", logoHint: "debate logo", description: "Hone your public speaking and argumentation skills. We participate in national and international debate competitions.", memberCount: 75 },
  { id: "soc-3", name: "Music Society", logoUrl: "https://picsum.photos/seed/society3/200/200", logoHint: "music notes", description: "For all the singers, instrumentalists, and music lovers. We organize jam sessions, concerts, and music theory classes.", memberCount: 200 },
  { id: "soc-4", name: "Art & Photography Club", logoUrl: "https://picsum.photos/seed/society4/200/200", logoHint: "camera paint", description: "Capture moments and create masterpieces. Join us for photo walks, art workshops, and gallery visits.", memberCount: 120 },
];

export let jobs: Job[] = [
    { id: "job-1", title: "Software Engineer Intern", company: "Innovate Inc.", logoUrl: "https://picsum.photos/seed/company1/200/200", logoHint: "company logo", location: "Remote", type: "Internship", department: "Engineering", postedDate: "2024-10-15T00:00:00.000Z" },
    { id: "job-2", title: "Product Manager", company: "Solutions Co.", logoUrl: "https://picsum.photos/seed/company2/200/200", logoHint: "company logo", location: "New York, NY", type: "Full-time", department: "Product", postedDate: "2024-10-12T00:00:00.000Z" },
    { id: "job-3", title: "Data Analyst", company: "DataDriven", logoUrl: "https://picsum.photos/seed/company3/200/200", logoHint: "data chart", location: "San Francisco, CA", type: "Full-time", department: "Analytics", postedDate: "2024-10-10T00:00:00.000Z" },
    { id: "job-4", title: "Marketing Intern", company: "Growth Gurus", logoUrl: "https://picsum.photos/seed/company4/200/200", logoHint: "marketing chart", location: "Remote", type: "Internship", department: "Marketing", postedDate: "2024-10-14T00:00:00.000Z" },
];

export let announcements: Announcement[] = [
    { id: "ann-1", title: "Mid-Term Examination Schedule", category: "Academic", date: "2024-10-10T00:00:00.000Z", content: "The schedule for the upcoming mid-term examinations has been released. Please check the student portal for details." },
    { id: "ann-2", title: "Campus Placement Drive: Innovate Inc.", category: "Placements", date: "2024-10-08T00:00:00.000Z", content: "Innovate Inc. will be conducting a recruitment drive for final year students on October 20th. Interested students must register by October 18th." },
    { id: "ann-3", title: "Library Closure for Maintenance", category: "General", date: "2024-10-05T00:00:00.000Z", content: "The central library will be closed on October 12th and 13th for annual maintenance. We apologize for the inconvenience." },
    { id: "ann-4", title: 'Emergency Water Shutdown', category: 'Urgent', date: new Date().toISOString(), content: 'There will be an emergency water shutdown in the engineering block from 2 PM to 4 PM today due to unforeseen maintenance.' }
];

export let resources: Resource[] = [
    { id: "res-1", title: "Data Structures & Algorithms Notes", type: "Study Material", category: "Notes", uploadedBy: "Prof. Jane Smith", uploadDate: new Date("2024-09-15"), fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", description: "Complete lecture notes for the CS301 course, covering all topics from arrays to graphs." },
    { id: "res-2", title: "Fall 2023 Mid-Term Papers", type: "Study Material", category: "Past Papers", uploadedBy: "Library Admin", uploadDate: new Date("2024-09-20"), fileUrl: "https://www.africau.edu/images/default/sample.pdf", description: "Collection of mid-term question papers from the previous year for all major departments." },
    { id: "res-3", title: "Academic Calendar 2024-2025", type: "Official Document", category: "Academic Calendar", uploadedBy: "Admin Office", uploadDate: new Date("2024-08-01"), fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", description: "Official academic calendar including term dates, holidays, and examination periods." },
    { id: "res-4", title: "Undergraduate Syllabus (2024)", type: "Official Document", category: "Syllabus", uploadedBy: "Admin Office", uploadDate: new Date("2024-08-10"), fileUrl: "https://www.africau.edu/images/default/sample.pdf", description: "The complete and updated syllabus for all undergraduate courses for the academic year 2024." },
    { id: "res-5", title: "Hostel Application Form", type: "Official Document", category: "Forms", uploadedBy: "Student Affairs", uploadDate: new Date("2024-08-05"), fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", description: "Application form for students seeking on-campus hostel accommodation." },
    { id: "res-6", title: "Tuition Fee Structure 2024", type: "Official Document", category: "Fee Structure", uploadedBy: "Finance Department", uploadDate: new Date("2024-07-25"), fileUrl: "https://www.africau.edu/images/default/sample.pdf", description: "Detailed breakdown of the tuition and other fees for all programs for the 2024 academic year." }
];

export let supportTickets: Ticket[] = [
    { id: 'tkt-1', student: "Sagar Ruhil", studentId: 'usr-1', title: 'Library Fine Dispute', category: 'Library', status: 'In Progress', submitted: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), description: "I returned a book on time but I was still charged a late fee." },
    { id: 'tkt-2', student: "Emily White", studentId: 'usr-8', title: 'Cannot access course materials', category: 'Academic', status: 'Open', submitted: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), description: "The link for the CS101 course materials is broken." },
    { id: 'tkt-3', student: 'Alex Doe', studentId: 'usr-x', title: 'WiFi Connectivity Issue', category: 'Technical', status: 'Closed', submitted: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), description: 'The WiFi in the engineering block is very slow.' },
    { id: 'tkt-4', student: "Michael Green", studentId: 'usr-9', title: 'Grade discrepancy in CS101', category: 'Academic', status: 'Open', submitted: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), description: "My midterm grade is showing as 75 but it should be 85." },
    { id: 'tkt-5', student: "Sagar Ruhil", studentId: 'usr-1', title: 'Reimbursement for event supplies', category: 'Finance', status: 'Open', submitted: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), description: "Requesting reimbursement for supplies purchased for the Tech Summit." },
];

const collectionsToSeed = {
    users,
    events,
    societies,
    jobs,
    announcements,
    resources,
    tickets: supportTickets,
};

export async function seedDatabase(firestore: Firestore) {
    if (!firestore) {
        throw new Error("Firestore instance is not available.");
    }
    console.log("Starting to seed database...");

    const batch = writeBatch(firestore);

    for (const [collectionName, data] of Object.entries(collectionsToSeed)) {
        console.log(`Seeding ${collectionName}...`);
        for (const item of data) {
            // Use the existing ID if it has one, otherwise let Firestore generate it
            const docRef = item.id ? doc(firestore, collectionName, item.id) : doc(collection(firestore, collectionName));
            batch.set(docRef, item);
        }
    }

    await batch.commit();
    console.log("Database seeded successfully!");
}

export async function clearDatabase(firestore: Firestore) {
    if (!firestore) {
        throw new Error("Firestore instance is not available.");
    }
    console.log("Starting to clear database...");
    const batch = writeBatch(firestore);

    for (const col of Object.keys(collectionsToSeed)) {
        try {
            const snapshot = await getDocs(collection(firestore, col));
            if (snapshot.empty) {
                console.log(`Collection '${col}' is already empty.`);
                continue;
            }
            console.log(`Clearing ${snapshot.size} documents from '${col}'...`);
            snapshot.docs.forEach(doc => {
                batch.delete(doc.ref);
            });
        } catch (error) {
            console.error(`Error clearing collection ${col}:`, error);
        }
    }

    try {
        await batch.commit();
        console.log("Database cleared successfully!");
    } catch (error) {
        console.error("Error committing batch delete:", error);
    }
}
