
import { useQuery } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { authFetch } from "@/lib/api";
import Link from "next/link";

async function fetchRecentConsultations() {
    return authFetch('/api/admin/recent-consultations');
}

export const RecentConsultations = () => {
    const { data: consultations, isLoading, isError } = useQuery({
        queryKey: ['recent-consultations'],
        queryFn: fetchRecentConsultations,
        refetchInterval: 60000 // Refresh every minute
    });

    if (isLoading) {
        return (
            <Card className="col-span-4 lg:col-span-2 border-gray-200">
                <CardHeader>
                    <CardTitle>Recent Consultations</CardTitle>
                    <CardDescription>Latest patient consultations</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="flex items-center justify-between pb-4">
                                <div className="flex items-center space-x-3">
                                    <Skeleton className="h-10 w-10 rounded-full" />
                                    <div className="space-y-2">
                                        <Skeleton className="h-4 w-[120px]" />
                                        <Skeleton className="h-3 w-[80px]" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Skeleton className="h-5 w-[80px]" />
                                    <Skeleton className="h-3 w-[100px]" />
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (isError || !consultations) {
        return (
            <Card className="col-span-4 lg:col-span-2 border-gray-200">
                <CardHeader>
                    <CardTitle>Recent Consultations</CardTitle>
                    <CardDescription>Latest patient consultations</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[200px] flex items-center justify-center text-red-500">
                        Failed to load consultations
                    </div>
                </CardContent>
            </Card>
        );
    }

    const statusColors = {
        completed: "bg-green-400",
        "in-progress": "bg-orange-400",
        scheduled: "bg-blue-400",
        cancelled: "bg-red-400"
    };

    return (
        <Card className="col-span-4 lg:col-span-2 border-gray-200">
            <CardHeader>
                <CardTitle>Recent Consultations</CardTitle>
                <CardDescription>
                    {consultations.length > 0
                        ? "Latest patient consultations"
                        : "No recent consultations"}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {consultations.map((consultation) => (
                        <div
                            key={consultation.id}
                            className="flex items-center justify-between border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                        >
                            <div className="flex items-center space-x-3">
                                <Avatar>
                                    <AvatarImage src={consultation.imageUrl} alt={consultation.patientName} />
                                    <AvatarFallback>
                                        {consultation.patientName.charAt(0)}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-medium">{consultation.patientName}</p>
                                    <p className="text-sm text-gray-500">{consultation.doctorName}</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-end text-sm">
                                <Badge
                                    className={cn(
                                        "text-white capitalize",
                                        statusColors[consultation.status] || "bg-gray-400"
                                    )}
                                >
                                    {consultation.status.replace("-", " ")}
                                </Badge>
                                <span className="text-muted-foreground mt-1">{consultation.date}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
            <CardFooter>
                <Link href="/dashboard/admin/consultations" className="w-full cursor-pointer">
                    <Button variant="outline" className="w-full cursor-pointer">
                        View All
                    </Button>
                </Link>
            </CardFooter>
        </Card>
    );
};
