import AdminLayout from "@/components/layouts/AdminLayout";
import { requireAdmin } from "@/server-actions/Auth/require-admin";

export default async function AdminRouteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await requireAdmin()
  return (
    <AdminLayout>
      {children}
    </AdminLayout>
  );
}