import { useState } from "react";
import { Plus, Search, MoreHorizontal, Eye, Ban, RotateCcw } from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { Button } from "@/components/ui/button";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { StatusBadge } from "@/components/ui/status-badge";
import { CreateCompanyDialog } from "@/components/companies/CreateCompanyDialog";
import { CompanyDetailSheet } from "@/components/companies/CompanyDetailSheet";

export interface Company {
  id: string;
  name: string;
  status: "active" | "suspended" | "pending";
  sites: number;
  users: number;
  createdAt: string;
  contactName: string;
  contactEmail: string;
  timezone: string;
}

const companiesData: Company[] = [
  { id: "1", name: "Turner Construction", status: "active", sites: 12, users: 89, createdAt: "2024-01-15", contactName: "John Smith", contactEmail: "john@turner.com", timezone: "America/New_York" },
  { id: "2", name: "Bechtel Corporation", status: "active", sites: 8, users: 124, createdAt: "2024-01-18", contactName: "Sarah Johnson", contactEmail: "sarah@bechtel.com", timezone: "America/Los_Angeles" },
  { id: "3", name: "Skanska AB", status: "pending", sites: 0, users: 3, createdAt: "2024-01-20", contactName: "Erik Lindberg", contactEmail: "erik@skanska.se", timezone: "Europe/Stockholm" },
  { id: "4", name: "Fluor Corporation", status: "suspended", sites: 5, users: 67, createdAt: "2023-11-10", contactName: "Mike Davis", contactEmail: "mike@fluor.com", timezone: "America/Chicago" },
  { id: "5", name: "AECOM", status: "active", sites: 15, users: 203, createdAt: "2023-10-05", contactName: "Lisa Chen", contactEmail: "lisa@aecom.com", timezone: "America/New_York" },
  { id: "6", name: "Kiewit Corporation", status: "active", sites: 9, users: 78, createdAt: "2023-12-01", contactName: "Robert Brown", contactEmail: "robert@kiewit.com", timezone: "America/Denver" },
  { id: "7", name: "PCL Construction", status: "active", sites: 6, users: 45, createdAt: "2024-01-08", contactName: "Amanda White", contactEmail: "amanda@pcl.com", timezone: "America/Edmonton" },
  { id: "8", name: "Granite Construction", status: "pending", sites: 0, users: 2, createdAt: "2024-01-22", contactName: "David Lee", contactEmail: "david@granite.com", timezone: "America/Los_Angeles" },
];

export default function Companies() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

  const filteredCompanies = companiesData.filter((company) => {
    const matchesSearch = company.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || company.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen">
      <AppHeader
        title="Construction Companies"
        subtitle="Manage all tenant companies on the platform"
      />

      <div className="p-8">
        {/* Filters and Actions */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search companies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={() => setIsCreateOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add New Company
          </Button>
        </div>

        {/* Table */}
        <div className="rounded-xl border border-border bg-card shadow-card">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-semibold">Company Name</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
                <TableHead className="font-semibold text-right">Sites</TableHead>
                <TableHead className="font-semibold text-right">Users</TableHead>
                <TableHead className="font-semibold">Created</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCompanies.map((company) => (
                <TableRow key={company.id} className="cursor-pointer" onClick={() => setSelectedCompany(company)}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-sm font-medium">
                        {company.name.charAt(0)}
                      </div>
                      <span className="font-medium">{company.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={company.status} />
                  </TableCell>
                  <TableCell className="text-right">{company.sites}</TableCell>
                  <TableCell className="text-right">{company.users}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(company.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setSelectedCompany(company); }}>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        {company.status !== "suspended" ? (
                          <DropdownMenuItem className="text-destructive" onClick={(e) => e.stopPropagation()}>
                            <Ban className="mr-2 h-4 w-4" />
                            Suspend Company
                          </DropdownMenuItem>
                        ) : (
                          <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                            <RotateCcw className="mr-2 h-4 w-4" />
                            Reactivate
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Empty state */}
        {filteredCompanies.length === 0 && (
          <div className="mt-12 text-center">
            <p className="text-muted-foreground">No companies found matching your criteria.</p>
          </div>
        )}
      </div>

      <CreateCompanyDialog open={isCreateOpen} onOpenChange={setIsCreateOpen} />
      <CompanyDetailSheet company={selectedCompany} onClose={() => setSelectedCompany(null)} />
    </div>
  );
}
