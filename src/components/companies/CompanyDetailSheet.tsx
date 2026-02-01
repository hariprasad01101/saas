import { Building2, Users, MapPin, Calendar, Mail, Globe, Ban, RotateCcw } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,//commit
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Company } from "@/pages/Companies";

interface CompanyDetailSheetProps {
  company: Company | null;
  onClose: () => void;
}

export function CompanyDetailSheet({ company, onClose }: CompanyDetailSheetProps) {
  if (!company) return null;

  return (
    <Sheet open={!!company} onOpenChange={() => onClose()}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-muted text-xl font-semibold">
              {company.name.charAt(0)}
            </div>
            <div className="flex-1">
              <SheetTitle className="text-xl">{company.name}</SheetTitle>
              <SheetDescription className="flex items-center gap-2 mt-1">
                <StatusBadge status={company.status} />
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <div className="mt-8 space-y-6">
          {/* Overview Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-border bg-muted/30 p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">Sites</span>
              </div>
              <p className="text-2xl font-semibold">{company.sites}</p>
            </div>
            <div className="rounded-lg border border-border bg-muted/30 p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Users className="h-4 w-4" />
                <span className="text-sm">Users</span>
              </div>
              <p className="text-2xl font-semibold">{company.users}</p>
            </div>
          </div>

          <Separator />

          {/* Company Information */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Company Information</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Contact Email</p>
                  <p className="text-sm font-medium">{company.contactEmail}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Primary Contact</p>
                  <p className="text-sm font-medium">{company.contactName}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Globe className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Timezone</p>
                  <p className="text-sm font-medium">{company.timezone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Created</p>
                  <p className="text-sm font-medium">
                    {new Date(company.createdAt).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Quick Stats */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Quick Stats</h4>
            <div className="rounded-lg border border-border">
              <div className="flex items-center justify-between p-4 border-b border-border">
                <span className="text-sm text-muted-foreground">Total Internal Users</span>
                <span className="text-sm font-medium">{Math.floor(company.users * 0.3)}</span>
              </div>
              <div className="flex items-center justify-between p-4 border-b border-border">
                <span className="text-sm text-muted-foreground">Total Contractors</span>
                <span className="text-sm font-medium">{Math.floor(company.users * 0.7)}</span>
              </div>
              <div className="flex items-center justify-between p-4">
                <span className="text-sm text-muted-foreground">Active Bookings</span>
                <span className="text-sm font-medium">{Math.floor(company.sites * 2.5)}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Actions */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Actions</h4>
            {company.status !== "suspended" ? (
              <Button variant="destructive" className="w-full">
                <Ban className="mr-2 h-4 w-4" />
                Suspend Company
              </Button>
            ) : (
              <Button variant="default" className="w-full">
                <RotateCcw className="mr-2 h-4 w-4" />
                Reactivate Company
              </Button>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
