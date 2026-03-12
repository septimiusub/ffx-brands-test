"use client";

import { useMemo } from "react";
import { Download, FileText, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { useOrg } from "@/providers/org-provider";
import { getInvoicesByOrg } from "@/data/repository";
import { toast } from "sonner";

function formatCurrency(amount: number, currency: string = "EUR"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

function formatPeriod(period: string): string {
  const [year, month] = period.split("-");
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long" });
}

export default function InvoicesPage() {
  const { activeOrg } = useOrg();

  const invoices = useMemo(
    () => (activeOrg ? getInvoicesByOrg(activeOrg.id) : []),
    [activeOrg]
  );

  const handleDownload = (invoiceId: string) => {
    toast.info("PDF download is not available in demo mode");
  };

  if (invoices.length === 0) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Billing & Invoices"
          description="View your billing history"
        />
        <EmptyState
          icon={CreditCard}
          title="No invoices yet"
          description="Your invoices will appear here once you start running promotions."
        />
      </div>
    );
  }

  // Calculate totals
  const totalPaid = invoices
    .filter((i) => i.status === "paid")
    .reduce((sum, i) => sum + i.amount, 0);
  const totalUnpaid = invoices
    .filter((i) => i.status === "unpaid" || i.status === "overdue")
    .reduce((sum, i) => sum + i.amount, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Billing & Invoices"
        description="View your billing history"
      />

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] backdrop-blur-[var(--glass-blur-sm)] shadow-[var(--glass-shadow-inset)] p-4">
          <p className="text-sm text-muted-foreground">Total Invoices</p>
          <p className="text-2xl font-bold">{invoices.length}</p>
        </div>
        <div className="rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] backdrop-blur-[var(--glass-blur-sm)] shadow-[var(--glass-shadow-inset)] p-4">
          <p className="text-sm text-muted-foreground">Total Paid</p>
          <p className="text-2xl font-bold text-green-500">
            {formatCurrency(totalPaid)}
          </p>
        </div>
        <div className="rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] backdrop-blur-[var(--glass-blur-sm)] shadow-[var(--glass-shadow-inset)] p-4">
          <p className="text-sm text-muted-foreground">Outstanding</p>
          <p className="text-2xl font-bold text-yellow-500">
            {formatCurrency(totalUnpaid)}
          </p>
        </div>
      </div>

      <div className="rounded-md border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-[var(--glass-blur)] shadow-[var(--glass-shadow-inset)]">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Period</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Issued</TableHead>
              <TableHead className="w-[100px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{invoice.id}</span>
                  </div>
                </TableCell>
                <TableCell>{formatPeriod(invoice.period)}</TableCell>
                <TableCell className="font-medium">
                  {formatCurrency(invoice.amount, invoice.currency)}
                </TableCell>
                <TableCell>
                  <StatusBadge status={invoice.status} />
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(invoice.issuedAt).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDownload(invoice.id)}
                  >
                    <Download className="mr-2 h-4 w-4" />
                    PDF
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
