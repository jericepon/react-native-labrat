import { Tabs } from "expo-router";

export default function _TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="about" options={{ title: "About" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
      <Tabs.Screen name="posts" options={{ title: "Posts" }} />
    </Tabs>
  )
}
