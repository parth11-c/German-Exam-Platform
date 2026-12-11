import { SEED_EXAMS } from '@/lib/seed-data';
import { VOCAB_TEST_COUNT } from '@/lib/vocab-bank';
import { LandingHomeClient } from '@/components/LandingHomeClient';

export default function HomePage() {
  return (
    <LandingHomeClient
      telcExamCount={SEED_EXAMS.filter((e) => e.category === 'mock').length}
      vocabTestCount={VOCAB_TEST_COUNT}
    />
  );
}
