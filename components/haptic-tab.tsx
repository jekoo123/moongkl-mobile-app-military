
// export function HapticTab(props: BottomTabBarButtonProps) {
//   return (
//     <PlatformPressable
//       {...props}
//       onPressIn={(ev) => {
//         if (process.env.EXPO_OS === 'ios') {
//           // Add a soft haptic feedback when pressing down on the tabs.
//           Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
//         }
//         props.onPressIn?.(ev);
//       }}
//     />
//   );
// }

import { Pressable } from "react-native";
export function HapticTab({ onPress, disabled, ...props }: any) {
  return (
    <Pressable
      {...props}
      onPress={disabled ? undefined : onPress} // disabled면 아무 것도 안함
    />
  );
}
