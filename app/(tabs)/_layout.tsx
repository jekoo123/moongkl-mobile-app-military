import { HapticTab } from "@/components/haptic-tab";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="ImHere"
        options={{
          title: "ImHere",
          tabBarIcon: ({ color }) => (
            <Entypo size={28} name="location" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: "준비 중",
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons
              name="book-open-variant-outline"
              size={28}
              color={color}
            />
          ),
          tabBarButton: (props) => <HapticTab {...props} disabled />,
        }}
      />

      <Tabs.Screen
        name="writing"
        options={{
          title: "Here쓰기",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="pencil" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="list"
        options={{
          title: "EveryHere",
          tabBarIcon: ({ color }) => (
            <MaterialIcons size={28} name="photo-library" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
