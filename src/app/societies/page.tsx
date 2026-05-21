
'use client';
import { AppHeader } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { type Society } from "@/lib/placeholder-data";
import { Users, UserPlus, CheckCircle } from "lucide-react";
import Image from "next/image";
import { useCollection, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection, query, doc, updateDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";

function SocietyCard({ society, userId }: { society: Society, userId: string | undefined }) {
    const { toast } = useToast();
    const firestore = useFirestore();
    const isMember = userId ? !!society.members?.[userId] : false;

    const handleJoin = async () => {
        if (!userId) {
            toast({ title: "Login Required", description: "You must be logged in to join a society.", variant: "destructive" });
            return;
        }
        
        try {
            const societyDocRef = doc(firestore, `universities/university-1/societies`, society.id);
            const updates: any = {
                [`members.${userId}`]: 'member',
                memberCount: (society.memberCount || 0) + 1
            };
            await updateDoc(societyDocRef, updates);
            toast({ title: "Welcome to the Club!", description: `You have joined ${society.name}.` });
        } catch (error: any) {
            toast({ title: "Error Joining", description: error.message, variant: "destructive" });
        }
    };

    return (
        <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
            <CardHeader className="p-0">
                <div className="relative">
                    <Image
                        src={society.logoUrl}
                        alt={`${society.name} logo`}
                        width={400}
                        height={200}
                        className="w-full h-40 object-cover"
                        data-ai-hint={society.logoHint}
                    />
                </div>
            </CardHeader>
            <CardContent className="p-4 flex flex-col flex-grow">
                <CardTitle className="text-lg font-bold mb-2 truncate">
                    {society.name}
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground mb-4 h-20 line-clamp-4 flex-grow">
                    {society.description}
                </CardDescription>
                <div className="flex justify-between items-center mt-auto">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>{society.memberCount} Members</span>
                    </div>
                    {isMember ? (
                        <Button size="sm" variant="outline" disabled>
                            <CheckCircle className="mr-2 h-4 w-4" /> Joined
                        </Button>
                    ) : (
                        <Button size="sm" onClick={handleJoin}>
                            <UserPlus className="mr-2 h-4 w-4" /> Join
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}

export default function SocietiesPage() {
    const firestore = useFirestore();
    const { user } = useUser();
    const universityId = 'university-1'; 
    
    const societiesQuery = useMemoFirebase(() => {
        if (!user) return null;
        return query(collection(firestore, `universities/${universityId}/societies`));
    }, [firestore, universityId, user]);
    const { data: societies, isLoading } = useCollection<Society>(societiesQuery);

    return (
        <div className="flex min-h-screen w-full flex-col">
            <AppHeader />
            <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-3xl font-headline font-bold">Societies & Clubs</h1>
                        <p className="text-muted-foreground">Discover student organizations and communities.</p>
                    </div>
                </div>

                {isLoading && <p className="text-center py-10">Loading societies...</p>}

                {!isLoading && societies && societies.length > 0 && (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {societies.map(society => (
                            <SocietyCard key={society.id} society={society} userId={user?.uid} />
                        ))}
                    </div>
                )}
                
                {!isLoading && (!societies || societies.length === 0) && (
                    <div className="text-center py-16 text-muted-foreground">
                        <p className="text-lg">No societies found.</p>
                        <p>Be the first to create one!</p>
                    </div>
                )}

            </main>
        </div>
    );
}
