import { auth } from '@clerk/nextjs/server';
import { HistoryClient } from '@/components/HistoryClient';

export default async function HistoryPage() {
  await auth.protect();
  return <HistoryClient />;
}
