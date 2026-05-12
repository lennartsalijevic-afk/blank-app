import { redirect } from 'next/navigation';
import { getCurrentUserId } from '@/lib/session';
import { OnboardingWizard } from '@/components/OnboardingWizard';

export default function OnboardingPage() {
  const uid = getCurrentUserId();
  if (uid) redirect('/swipe');
  return <OnboardingWizard />;
}
