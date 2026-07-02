import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

function DashboardCard({ title, value }) {
    return (
        <Card>
            <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-3xl font-bold">{value}</p>
            </CardContent>
        </Card>
    )
}

export default DashboardCard;
