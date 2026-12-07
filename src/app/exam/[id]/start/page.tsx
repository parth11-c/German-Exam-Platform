import { auth } from '@clerk/nextjs/server';
import { ExamPreflightClient } from '@/components/exam/ExamPreflightClient';

export default async function ExamStartPage(props: {
  params: Promise<{ id: string }>;
}) {
  await auth.protect();
  const { id } = await props.params;
  return <ExamPreflightClient examId={id} />;
}
