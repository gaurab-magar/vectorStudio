import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const leads = [
  {
    id: 1,
    name: "Emma Thompson",
    email: "emma.t@email.com",
    shootType: "Wedding",
    status: "New",
    followUpDate: "Apr 12, 2026",
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "m.chen@email.com",
    shootType: "Portrait",
    status: "Contacted",
    followUpDate: "Apr 14, 2026",
  },
  {
    id: 3,
    name: "Sarah Williams",
    email: "sarah.w@email.com",
    shootType: "Family",
    status: "Proposal Sent",
    followUpDate: "Apr 15, 2026",
  },
  {
    id: 4,
    name: "James Rodriguez",
    email: "j.rodriguez@email.com",
    shootType: "Corporate",
    status: "New",
    followUpDate: "Apr 16, 2026",
  },
  {
    id: 5,
    name: "Lisa Park",
    email: "lisa.park@email.com",
    shootType: "Engagement",
    status: "Contacted",
    followUpDate: "Apr 17, 2026",
  },
]

const statusColors: Record<string, "default" | "secondary" | "outline"> = {
  New: "default",
  Contacted: "secondary",
  "Proposal Sent": "outline",
}

export function RecentLeadsTable() {
  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-base font-semibold">Recent Leads</CardTitle>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-6">Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Shoot Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="pr-6">Follow-up Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leads.map((lead) => (
              <TableRow key={lead.id}>
                <TableCell className="pl-6 font-medium">{lead.name}</TableCell>
                <TableCell className="text-muted-foreground">{lead.email}</TableCell>
                <TableCell>{lead.shootType}</TableCell>
                <TableCell>
                  <Badge variant={statusColors[lead.status]}>{lead.status}</Badge>
                </TableCell>
                <TableCell className="pr-6 text-muted-foreground">{lead.followUpDate}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
