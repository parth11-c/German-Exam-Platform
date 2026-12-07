import { auth } from '@clerk/nextjs/server';
import { AttemptPageClient } from '@/components/exam/AttemptPageClient';

export default async function AttemptExamPage(props: {
  params: Promise<{ attemptId: string }>;
}) {
  await auth.protect();
  const { attemptId } = await props.params;
  return <AttemptPageClient attemptId={attemptId} />;
}
