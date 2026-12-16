import { auth } from '@clerk/nextjs/server';
import { notFound } from 'next/navigation';
import { getVocabTestById } from '@/lib/vocab-bank';
import { VocabExamClient } from '@/components/vocab/VocabExamClient';

export default async function VocabTestPage(props: {
  params: Promise<{ testId: string }>;
}) {
  await auth.protect();
  const { testId } = await props.params;
  if (!getVocabTestById(testId)) {
    notFound();
  }
  return <VocabExamClient key={testId} testId={testId} />;
}
