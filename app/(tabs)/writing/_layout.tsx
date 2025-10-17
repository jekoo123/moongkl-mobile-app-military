import { Stack } from "expo-router";

export default function WritingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="register" />
      <Stack.Screen name="preview" />
      <Stack.Screen name="qrCode" />
    </Stack>
  );
}
