import { redirect } from 'next/navigation';
import { getCurrentUserId } from '@/lib/session';
import { LandingHero } from '@/components/LandingHero';

export default function Home() {
  const uid = getCurrentUserId();
  if (uid) redirect('/swipe');
  return <LandingHero />;
}
