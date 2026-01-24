import { useState } from "react";
import { Search } from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface PlatformUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "manager" | "operator" | "contractor";
  company: string;
  status: "active" | "inactive";
}

const usersData: PlatformUser[] = [
  { id: "1", name: "John Smith", email: "john@turner.com", role: "admin", company: "Turner Construction", status: "active" },
  { id: "2", name: "Sarah Johnson", email: "sarah@bechtel.com", role: "admin", company: "Bechtel Corporation", status: "active" },
  { id: "3", name: "Mike Davis", email: "mike@turner.com", role: "manager", company: "Turner Construction", status: "active" },
  { id: "4", name: "Lisa Chen", email: "lisa@aecom.com", role: "admin", company: "AECOM", status: "active" },
  { id: "5", name: "Robert Brown", email: "robert@kiewit.com", role: "operator", company: "Kiewit Corporation", status: "inactive" },
  { id: "6", name: "Amanda White", email: "amanda@pcl.com", role: "admin", company: "PCL Construction", status: "active" },
  { id: "7", name: "David Lee", email: "david@turner.com", role: "contractor", company: "Turner Construction", status: "active" },
  { id: "8", name: "Emily Wilson", email: "emily@bechtel.com", role: "manager", company: "Bechtel Corporation", status: "active" },
  { id: "9", name: "James Taylor", email: "james@aecom.com", role: "operator", company: "AECOM", status: "inactive" },
  { id: "10", name: "Jennifer Martinez", email: "jennifer@kiewit.com", role: "admin", company: "Kiewit Corporation", status: "active" },
];

const roleColors: Record<string, string> = {
  admin: "bg-primary/10 text-primary hover:bg-primary/20",
  manager: "bg-chart-5/10 text-chart-5 hover:bg-chart-5/20",
  operator: "bg-chart-4/10 text-chart-4 hover:bg-chart-4/20",
  contractor: "bg-muted text-muted-foreground hover:bg-muted/80",
};

export default function PlatformUsers() {
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [companyFilter, setCompanyFilter] = useState<string>("all");

  const companies = [...new Set(usersData.map((u) => u.company))];

  const filteredUsers = usersData.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    const matchesCompany = companyFilter === "all" || user.company === companyFilter;
    return matchesSearch && matchesRole && matchesCompany;
  });

  return (
    <div className="min-h-screen">
      <AppHeader
        title="Platform Users"
        subtitle="All users across tenant companies"
      />

      <div className="p-8">
        {/* Filters */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={companyFilter} onValueChange={setCompanyFilter}>
            <SelectTrigger className="w-52">
              <SelectValue placeholder="All Companies" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Companies</SelectItem>
              {companies.map((company) => (
                <SelectItem key={company} value={company}>
                  {company}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="All Roles" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="manager">Manager</SelectItem>
              <SelectItem value="operator">Operator</SelectItem>
              <SelectItem value="contractor">Contractor</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <div className="rounded-xl border border-border bg-card shadow-card">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-semibold">User</TableHead>
                <TableHead className="font-semibold">Role</TableHead>
                <TableHead className="font-semibold">Company</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-sm font-medium">
                        {user.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={roleColors[user.role]}>
                      {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{user.company}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          user.status === "active" ? "bg-success" : "bg-muted-foreground"
                        }`}
                      />
                      <span className={user.status === "active" ? "text-foreground" : "text-muted-foreground"}>
                        {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Summary */}
        <div className="mt-4 text-sm text-muted-foreground">
          Showing {filteredUsers.length} of {usersData.length} users
        </div>
      </div>
    </div>
  );
}
