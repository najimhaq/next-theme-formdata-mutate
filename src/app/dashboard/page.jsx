// app/dashboard/page.js

import { redirect } from 'next/navigation';
import { getUser } from '@/lib/auth';
import { getProfile } from '@/app/api/api';

export default async function DashboardPage() {
  const user = getUser();

  if (!user) {
    redirect('/login');
  }

  const profile = await getProfile();

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome {profile.name}</p>
    </div>
  );
}
