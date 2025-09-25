import { Stack } from 'expo-router';
import AuthGuard from '../AuthGuard';

export default function StaffLayout() {
  return (
    <AuthGuard>
      <Stack />
    </AuthGuard>
  );
}
