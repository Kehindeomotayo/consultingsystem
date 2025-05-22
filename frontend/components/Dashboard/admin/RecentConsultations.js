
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

const recentConsultations = [
    {
        id: "1",
        patientName: "Jane Cooper",
        doctorName: "Dr. Robert Fox",
        date: "Today, 10:30 AM",
        status: "completed",
        imageUrl: "/placeholder.svg",
    },
    {
        id: "2",
        patientName: "Wade Warren",
        doctorName: "Dr. Esther Howard",
        date: "Today, 11:45 AM",
        status: "in-progress",
        imageUrl: "/placeholder.svg",
    },
    {
        id: "3",
        patientName: "Leslie Alexander",
        doctorName: "Dr. Jenny Wilson",
        date: "Today, 01:15 PM",
        status: "scheduled",
        imageUrl: "/placeholder.svg",
    },
];

export const RecentConsultations = () => {
    return (
        <Card className="col-span-4 lg:col-span-2 border-gray-200">
            <CardHeader>
                <CardTitle>Recent Consultations</CardTitle>
                <CardDescription>Latest patient consultations</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {recentConsultations.map((consultation) => (
                        <div
                            key={consultation.id}
                            className="flex items-center justify-between border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                        >
                            <div className="flex items-center space-x-3">
                                <Avatar>
                                    <AvatarImage src={consultation.imageUrl} alt={consultation.patientName} />
                                    <AvatarFallback>{consultation.patientName.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-medium">{consultation.patientName}</p>
                                    <p className="text-sm text-gray-500">{consultation.doctorName}</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-end text-sm">
                                <Badge
                                    className={cn('text-white',
                                        consultation.status === "completed"
                                            ? "bg-green-400"
                                            : consultation.status === "in-progress"
                                                ? "bg-orange-400"
                                                : "bg-blue-400"
                                    )}
                                >
                                    {consultation.status}
                                </Badge>
                                <span className="text-muted-foreground mt-1">{consultation.date}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
            <CardFooter>
                <Button variant="outline" className="w-full">View All</Button>
            </CardFooter>
        </Card>
    );
};
