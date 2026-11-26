import AppIcon from "@/components/AppIcon/AppIcon";
import { IconName } from "@/components/AppIcon/icons";
import { Tabs } from "expo-router";
import { ColorValue } from "react-native";

function makeTabIcon({ name, color }: { name: IconName, color: ColorValue }) {
  return <AppIcon color={color} name={name} />
}

export default function _TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: ({ color }) => <AppIcon color={color} name="home" /> }} />
      <Tabs.Screen name="about" options={{ title: "About", tabBarIcon: ({ color }) => <AppIcon color={color} name="about" /> }} />
      <Tabs.Screen name="profile" options={{ title: "Profile", tabBarIcon: ({ color }) => <AppIcon color={color} name="profile" /> }} />
      <Tabs.Screen name="posts" options={{ title: "Posts", tabBarIcon: ({ color }) => <AppIcon color={color} name="posts" /> }} />
    </Tabs>
    // <NativeTabs>
    //   <NativeTabs.Trigger name="index">
    //       <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
    //       <NativeTabs.Trigger.Icon sf="homepod.fill" md="home" />
    //   </NativeTabs.Trigger>
    //   <NativeTabs.Trigger name="about">
    //       <NativeTabs.Trigger.Label>About</NativeTabs.Trigger.Label>
    //       <NativeTabs.Trigger.Icon sf="info.bubble" md="info" />
    //   </NativeTabs.Trigger>
    // </NativeTabs>
  )
}
