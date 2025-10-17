import React from "react";
import { Image, StyleSheet, View, useWindowDimensions } from "react-native";

export default function Imhere() {
  const { width, height } = useWindowDimensions();

  const spacing = 16;
  const imageWidth = width * 0.75;
  const imageHeight = imageWidth / (4267 / 5692);

  // 로고 비율
  const logo1Aspect = 921 / 227; // 약 4.06
  const logo2Aspect = 278 / 49; // 약 5.67

  // 로고 크기
  const logo1Width = width * 0.3;
  const logo1Height = logo1Width / logo1Aspect;
  const logo2Width = width * 0.3;
  const logo2Height = logo2Width / logo2Aspect;

  return (
    <View style={[styles.container, { paddingHorizontal: spacing / 2 }]}>
      {/* ===== 상단 로고 ===== */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          width: "100%",
          alignItems: "center",
          marginBottom: spacing * 6,
          paddingHorizontal: spacing,
        }}
      >
        <Image
          source={require("../../../assets/images/military/logo1.jpg")}
          style={{
            width: logo1Width,
            height: logo1Height,
            resizeMode: "contain",
          }}
        />
        <Image
          source={require("../../../assets/images/military/logo2.jpg")}
          style={{
            width: logo2Width,
            height: logo2Height,
            resizeMode: "contain",
          }}
        />
      </View>
      <View
        style={{
          width: imageWidth,
          height: imageHeight,
          backgroundColor: "white",
          paddingHorizontal: spacing,
          // iOS 그림자
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.25,
          shadowRadius: 6,
          // Android 그림자
          elevation: 8,
        }}
      >
        <Image
          source={require("../../../assets/images/military/initial.jpg")}
          style={{
            width: "100%",
            height: "100%",
            resizeMode: "contain",
          }}
        />
      </View>

      <View style={{ marginBottom: spacing * 3 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f7f7f7",
  },
  image: { width: "100%", height: "100%", resizeMode: "cover" },
});
