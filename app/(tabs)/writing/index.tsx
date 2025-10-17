import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";

const images = [
  { id: 1, src: require("../../../assets/images/military/skin1.jpg") },
  { id: 2, src: require("../../../assets/images/military/skin2.jpg") },
  { id: 3, src: require("../../../assets/images/military/skin3.jpg") },
  { id: 4, src: require("../../../assets/images/military/skin4.jpg") },
];

export default function PhotoSelectScreen() {
  const [selected, setSelected] = useState<number | null>(null);
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  const numColumns = 2;
  const spacing = Math.min(width, height) * 0.03;
  const imageWidth = (width * 0.9) / numColumns;
  const imageHeight = imageWidth / (4000 / 2250);

  const fontSize = Math.min(width, height) * 0.023;
  const paddingVertical = Math.min(width, height) * 0.02;
  const paddingHorizontal = Math.min(width, height) * 0.06;

  // 로고 비율
  const logo1Aspect = 921 / 227; // 약 4.06
  const logo2Aspect = 278 / 49; // 약 5.67

  // 로고 크기
  const logo1Width = width * 0.3;
  const logo1Height = logo1Width / logo1Aspect;
  const logo2Width = width * 0.3;
  const logo2Height = logo2Width / logo2Aspect;

  return (
    <View style={[styles.container, { paddingHorizontal: spacing }]}>
      {/* ===== 상단 로고 ===== */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          width: "100%",
          alignItems: "center",
          marginBottom: spacing * 3,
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

      {/* ===== 단계 표시 바 ===== */}
      <View
        style={{
          flexDirection: "row",
          width: imageWidth * numColumns,
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: spacing * 2,
          gap: spacing / 2,
        }}
      >
        <View
          style={{
            flex: 1,
            height: width / 16,
            borderRadius: width / 32,
            backgroundColor: "#24a4adff",
            justifyContent: "center",
            paddingHorizontal: spacing * 0.5,
          }}
        >
          <Text
            style={{
              fontSize,
              color: "#fff",
              fontWeight: "bold",
              paddingLeft: spacing * 1.2,
            }}
          >
            01 | 원하는 메시지 바탕화면을 선택해주세요
          </Text>
        </View>
        <View
          style={{
            width: width / 16,
            height: width / 16,
            borderRadius: width / 32,
            backgroundColor: "#cbc9c9ff",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ color: "white", fontSize, fontWeight: "bold" }}>
            02
          </Text>
        </View>

        <View
          style={{
            width: width / 16,
            height: width / 16,
            borderRadius: width / 32,
            backgroundColor: "#cbc9c9ff",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ color: "white", fontSize, fontWeight: "bold" }}>
            03
          </Text>
        </View>
      </View>

      {/* ===== 이미지 선택 영역 ===== */}
      <View style={[styles.grid, { marginTop: spacing }]}>
        {images.map((img) => (
          <View key={img.id} style={{ alignItems: "center" }}>
            <TouchableOpacity
              style={[
                {
                  width: imageWidth,
                  height: imageHeight,
                  marginHorizontal: spacing / 3,
                  // borderColor: selected === img.id ? "#FF6121" : "#b3b3b3", // ✅ 연한 회색
                  // borderWidth: selected === img.id ? 2 : 1,
                },
              ]}
              onPress={() => setSelected(selected === img.id ? null : img.id)}
            >
              <Image source={img.src} style={styles.image} />
            </TouchableOpacity>

            <Pressable
              onPress={() => setSelected(selected === img.id ? null : img.id)}
              style={() => ({
                backgroundColor: selected === img.id ? "#FF6121" : "white",
                borderRadius: 50,
                borderWidth: selected === img.id ? 0 : 1,
                borderColor: selected === img.id ? "#FF6121" : "#b3b3b3", // ✅ 연한 회색
                alignItems: "center",
                marginTop: spacing / 1.5,
                marginBottom: spacing * 1.5,
                width: width / 22,
                height: width / 22,
                justifyContent: "center",
              })}
            >
              <Ionicons
                name="checkmark"
                size={fontSize * 1.2}
                color={selected === img.id ? "#fff" : "#b3b3b3"} // ✅ 연한 회색
              />
            </Pressable>
          </View>
        ))}
      </View>

      {/* ===== 하단 구분선 ===== */}
      <View
        style={{
          borderBottomWidth: 0.5,
          borderBottomColor: "#6d6d6dff",
          width: imageWidth * 2 + (spacing / 1.5) * 2,
          marginBottom: spacing * 0.8,
        }}
      />

      {/* ===== 확인 버튼 ===== */}
      <Pressable
        onPress={() =>
          router.push({
            pathname: "/writing/register",
            params: { id: selected },
          })
        }
        disabled={selected === null}
        style={({ pressed }) => ({
          backgroundColor: selected ? "#FF6121" : "#3e3a39",
          opacity: pressed || selected === null ? 0.7 : 1,
          paddingVertical: paddingVertical,
          paddingHorizontal: paddingHorizontal * 1.7,
          borderRadius: 6,
          alignItems: "center",
          marginTop: spacing,
        })}
      >
        <Text style={{ color: "#fff", fontSize: fontSize * 1.2 }}>선택</Text>
      </Pressable>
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
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center" },
  image: { width: "100%", height: "100%", resizeMode: "cover" },
});
