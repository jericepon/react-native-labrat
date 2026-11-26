import { Button, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <ScrollView>
      <Button color={"#0485f7"} title="Text" onPress={() => alert("Test")} />
      {Array.from({ length: 20 }, (item) => ({ id: `post-${Math.random()}` })).map((i) => (
        <View style={style.block} key={i.id}>
          <Text>{ i.id }</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const style = StyleSheet.create({
  block: {
    backgroundColor: "orange",
    padding: 50,
    borderBottomWidth: 1,
  },
});
