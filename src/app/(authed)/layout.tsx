import { AuthProvider } from "@/providers/auth-provider";
import { OrgProvider } from "@/providers/org-provider";
import { AuthGate } from "@/components/layout/auth-gate";

export default function AuthedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <OrgProvider>
        <AuthGate>{children}</AuthGate>
      </OrgProvider>
    </AuthProvider>
  );
}
