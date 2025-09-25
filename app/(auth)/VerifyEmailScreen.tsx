
import { VerifyEmailForm } from '@/components/verify-email-form';
import { useLocalSearchParams } from 'expo-router';
import { Modal, Pressable, View } from 'react-native';

export default function VerifyEmailScreen() {
  const params = useLocalSearchParams();
  const email = typeof params.email === 'string' ? params.email : '';
  return (
    <Modal animationType="slide" transparent visible>
      <Pressable
        style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.2)' }}
        onPress={() => {
          // Dismiss modal on backdrop press
          // Use router.back() to close modal
          // (no-op if already at root)
          if (typeof window !== 'undefined') {
            // For web, fallback
            window.history.back();
          }
        }}
      >
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Pressable onPress={() => {}} style={{ width: '100%', alignItems: 'center' }}>
            <VerifyEmailForm email={email} />
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
}
