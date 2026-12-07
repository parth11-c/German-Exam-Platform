import { auth, currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { SEED_EXAMS } from '@/lib/seed-data';
import { AdminPageClient } from '@/components/admin/AdminPageClient';

export default async function AdminPage() {
  await auth.protect();
  const user = await currentUser();
  const role = (user?.publicMetadata as { role?: string } | undefined)?.role;
  if (role !== 'admin') {
    redirect('/');
  }
  return <AdminPageClient templateContent={SEED_EXAMS[0].content} />;
}
