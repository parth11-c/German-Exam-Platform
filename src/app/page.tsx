import { SEED_EXAMS } from '@/lib/seed-data';
import { LandingHomeClient } from '@/components/LandingHomeClient';

export default function HomePage() {
  return (
    <LandingHomeClient
      telcExamCount={SEED_EXAMS.filter((e) => e.category === 'mock').length}
    />
  );
}
