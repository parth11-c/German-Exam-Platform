import { auth } from '@clerk/nextjs/server';
import { ResultsPageClient } from '@/components/results/ResultsPageClient';

export default async function ResultsPage(props: {
  params: Promise<{ attemptId: string }>;
}) {
  await auth.protect();
  const { attemptId } = await props.params;
  return <ResultsPageClient attemptId={attemptId} />;
}
