import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>This is about page</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
})