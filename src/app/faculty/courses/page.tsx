'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, Users, FileText } from "lucide-react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const courses = [
    { id: "CS301", name: "Advanced Algorithms", studentCount: 45, gradebookStatus: "Up to date" },
    { id: "CS402", name: "Compilers", studentCount: 30, gradebookStatus: "Pending" },
    { id: "CS501", name: "Operating Systems", studentCount: 53, gradebookStatus: "Up to date" },
]

export default function MyCoursesPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
        <div className="flex items-center gap-4">
             <Button variant="outline" size="icon" className="h-8 w-8" asChild>
              <Link href="/faculty-dashboard">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back to Dashboard</span>
              </Link>
            </Button>
            <h1 className="text-xl md:text-2xl font-semibold">My Courses</h1>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Manage Your Courses</CardTitle>
                <CardDescription>View course details, manage student rosters, and update gradebooks.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Course ID</TableHead>
                            <TableHead>Course Name</TableHead>
                            <TableHead>Enrolled Students</TableHead>
                            <TableHead>Gradebook</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {courses.map(course => (
                            <TableRow key={course.id}>
                                <TableCell className="font-medium">{course.id}</TableCell>
                                <TableCell>{course.name}</TableCell>
                                <TableCell>{course.studentCount}</TableCell>
                                <TableCell>{course.gradebookStatus}</TableCell>
                                <TableCell className="text-right space-x-2">
                                    <Button variant="outline" size="sm"><Users className="mr-2 h-4 w-4"/>Roster</Button>
                                    <Button variant="outline" size="sm"><FileText className="mr-2 h-4 w-4"/>Gradebook</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
