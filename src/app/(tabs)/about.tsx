import FingerprintAuth from '@/components/FingerprintAuth/FingerprintAuth';
import { StyleSheet, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <FingerprintAuth />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center"
  }
})