
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Mon', consultations: 12 },
    { name: 'Tue', consultations: 19 },
    { name: 'Wed', consultations: 15 },
    { name: 'Thu', consultations: 21 },
    { name: 'Fri', consultations: 25 },
    { name: 'Sat', consultations: 18 },
    { name: 'Sun', consultations: 10 },
];

export const ConsultationChart = () => {
    return (
        <Card className="col-span-4 border-gray-200">
            <CardHeader>
                <CardTitle>Weekly Consultations</CardTitle>
            </CardHeader>
            <CardContent className="pt-2">
                <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'white',
                                    borderRadius: '8px',
                                    border: '1px solid #e2e8f0'
                                }}
                            />
                            <Bar dataKey="consultations" fill="#38BDF8" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
};
