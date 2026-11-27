import fingerprintIcon from "@expo/material-symbols/fingerprint.xml";
import { Host, Icon, IconButton } from '@expo/ui/jetpack-compose';
import * as LocalAuthentication from 'expo-local-authentication';
import { Alert, View } from 'react-native';

export default function FingerprintAuth() {
  const handleAuthenticate = async () => {
    // 1. Check if hardware supports biometrics and if a fingerprint is saved
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();

    if (!hasHardware || !isEnrolled)
    {
      Alert.alert('Unavailable', 'Fingerprint authentication is not set up on this device.');
      return;
    }

    // 2. Prompt the user for their fingerprint
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Confirm your fingerprint to continue',
      fallbackLabel: 'Use Passcode',
      cancelLabel: 'Cancel',
    });

    if (result.success)
    {
      Alert.alert('Success', 'Authenticated!');
    } else
    {
      Alert.alert('Failed', 'Authentication was canceled or failed.');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Host matchContents>
        <IconButton onClick={handleAuthenticate}>
          <Icon source={fingerprintIcon} size={90} tint="#007AFF" />
        </IconButton>
      </Host>
    </View>
  );
}
