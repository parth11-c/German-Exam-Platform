import { auth } from '@clerk/nextjs/server';
import { VocabResultsClient } from '@/components/vocab/VocabResultsClient';

export default async function VocabResultsPage(props: {
  params: Promise<{ attemptId: string }>;
}) {
  await auth.protect();
  const { attemptId } = await props.params;
  return <VocabResultsClient attemptId={attemptId} />;
}
