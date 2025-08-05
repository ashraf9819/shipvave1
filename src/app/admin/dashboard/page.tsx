import { UsersTable } from "@/components/admin/users-table";

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold font-headline mb-4">User Management</h1>
      <UsersTable />
    </div>
  );
}
