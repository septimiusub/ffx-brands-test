import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type StatusType =
  | "active"
  | "draft"
  | "archived"
  | "pending"
  | "pending_review"
  | "blocked"
  | "submitted"
  | "paused"
  | "completed"
  | "rejected"
  | "paid"
  | "unpaid"
  | "overdue";

const statusConfig: Record<StatusType, { label: string; className: string }> = {
  active: {
    label: "Active",
    className: "bg-green-500/10 text-green-500 hover:bg-green-500/20",
  },
  draft: {
    label: "Draft",
    className: "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20",
  },
  archived: {
    label: "Archived",
    className: "bg-gray-500/10 text-gray-500 hover:bg-gray-500/20",
  },
  pending: {
    label: "Pending",
    className: "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20",
  },
  pending_review: {
    label: "Pending Review",
    className: "bg-yellow-500/10 text-yellow-600 hover:bg-yellow-500/20",
  },
  blocked: {
    label: "Blocked",
    className: "bg-red-500/10 text-red-500 hover:bg-red-500/20",
  },
  submitted: {
    label: "Submitted",
    className: "bg-purple-500/10 text-purple-500 hover:bg-purple-500/20",
  },
  paused: {
    label: "Paused",
    className: "bg-orange-500/10 text-orange-500 hover:bg-orange-500/20",
  },
  completed: {
    label: "Completed",
    className: "bg-teal-500/10 text-teal-500 hover:bg-teal-500/20",
  },
  rejected: {
    label: "Rejected",
    className: "bg-red-500/10 text-red-500 hover:bg-red-500/20",
  },
  paid: {
    label: "Paid",
    className: "bg-green-500/10 text-green-500 hover:bg-green-500/20",
  },
  unpaid: {
    label: "Unpaid",
    className: "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20",
  },
  overdue: {
    label: "Overdue",
    className: "bg-red-500/10 text-red-500 hover:bg-red-500/20",
  },
};

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge variant="secondary" className={cn(config.className, className)}>
      {config.label}
    </Badge>
  );
}
