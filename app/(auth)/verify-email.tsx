import { VerifyEmailForm } from '@/components/verify-email-form';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Modal, Pressable, View } from 'react-native';

export default function VerifyEmailModal() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const email = typeof params.email === 'string' ? params.email : '';
  return (
    <Modal animationType="slide" transparent visible>
      <Pressable
        style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.2)' }}
        onPress={() => router.back()}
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
