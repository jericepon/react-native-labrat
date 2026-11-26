import { FlatList, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <FlatList style={{ marginVertical: 8 }}
      data={Array.from({ length: 20 }, (_, index) => index)}
      renderItem={() => <View style={styles.block}>
        <Text>Edit src/app/index.tsx to edit this screen.</Text>
      </View>}
      keyExtractor={item => String(item)}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    paddingLeft: 15,
    paddingRight: 15,
    flex: 1,
    backgroundColor: 'red',
    gap: 10,
    // alignItems: "center",
    // justifyContent: "center",
  },
  block: {
    flex: 1,
    borderRadius: 30,
    padding: 20,
    maxHeight: 150,
    backgroundColor: "#f9c2ff",
    marginVertical: 8,
    marginHorizontal: 10,
  }
});
