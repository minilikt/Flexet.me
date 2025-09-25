import { ResetPasswordForm } from '../../components/reset-password-form';
import { Modal, View, StyleSheet } from 'react-native';

export default function ResetPasswordScreen() {
  return (
    <Modal animationType="slide" transparent={true} visible={true}>
      <View style={styles.centered}>
        <ResetPasswordForm />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
});
