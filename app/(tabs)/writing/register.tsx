import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";

export default function RegisterScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const [text, setText] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedFont, setSelectedFont] = useState<string>("Moongkl"); // 기본 폰트

  const spacing = Math.min(width, height) * 0.03;

  // 이미지 비율 유지 (4000:2250)
  const imageWidth = width * 0.9;
  const imageHeight = imageWidth / (4000 / 2250);
  const fontSize = Math.min(width, height) * 0.023;

  // 이미지 소스
  const imageMap: Record<string, any> = {
    "1": require("../../../assets/images/military/skin1.jpg"),
    "2": require("../../../assets/images/military/skin2.jpg"),
    "3": require("../../../assets/images/military/skin3.jpg"),
    "4": require("../../../assets/images/military/skin4.jpg"),
  };
  const imageSource = imageMap[id as string] ?? imageMap["1"];

  // 글씨 위치 박스
  const textBoxWidth = spacing * 13;
  const textBoxHeight = spacing * 7.8;
  const textPositionMap: Record<
    string,
    { top?: number; bottom?: number; left?: number; right?: number }
  > = {
    "1": { top: imageHeight * 0.06, left: imageWidth / 2 - textBoxWidth / 2 },
    "2": { top: imageHeight * 0.15, right: imageWidth * 0.05 },
    "3": { bottom: imageHeight * 0.13, left: imageWidth * 0.05 },
    "4": { top: imageHeight * 0.17, left: imageWidth * 0.05 },
  };
  const textPosition = textPositionMap[id as string] ?? textPositionMap["1"];

  // 로고 비율
  const logo1Aspect = 921 / 227;
  const logo2Aspect = 278 / 49;
  const logo1Width = width * 0.3;
  const logo1Height = logo1Width / logo1Aspect;
  const logo2Width = width * 0.3;
  const logo2Height = logo2Width / logo2Aspect;

  // 폰트 버튼 옵션
  const fontOptions = [
    { name: "뭉클체", key: "Moongkl" },
    { name: "진우체", key: "Jinu" },
    { name: "나눔체", key: "Nanum" },
    { name: "세야체", key: "Seya" },
    { name: "예지체", key: "Yeji" },
  ];

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={[styles.container, { paddingHorizontal: spacing }]}>
        {/* 로고 */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: "100%",
            alignItems: "center",
            marginBottom: spacing * 2.5,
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

        {/* 단계 표시 바 */}
        <View
          style={{
            flexDirection: "row",
            width: imageWidth,
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: spacing * 2,
            gap: spacing / 2,
          }}
        >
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
              01
            </Text>
          </View>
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
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              02 | 선택하신 스킨에 자신의 이야기를 적으세요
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

        {/* 이미지 + 글씨 */}
        <View
          style={{
            width: imageWidth,
            height: imageHeight,
            marginBottom: spacing * 0.5,
            marginTop: spacing,
          }}
        >
          <ImageBackground
            source={imageSource}
            style={{ width: "100%", height: "100%", overflow: "hidden" }}
            resizeMode="contain"
          >
            <View
              style={{
                position: "absolute",
                backgroundColor: "rgba(255, 255, 255, 0.3)",
                padding: 10,
                borderRadius: 6,
                height: textBoxHeight,
                width: textBoxWidth,
                ...textPosition,
              }}
            >
              <Text
                style={{
                  fontSize:
                    selectedFont === "Jinu"
                      ? fontSize * 1.7
                      : selectedFont === "Nanum"
                      ? fontSize * 1.5
                      : fontSize * 1.9,

                  color: "#222",
                  fontFamily: selectedFont, // RootLayout에서 로드한 폰트 사용
                }}
              >
                {text || "여기에 글씨가 표시됩니다"}
              </Text>
            </View>
          </ImageBackground>
        </View>

        {/* 글자수 표시 */}
        <View
          style={{
            alignItems: "flex-end",
            width: imageWidth,
            marginBottom: spacing * 0.6,
          }}
        >
          <Text
            style={{
              alignSelf: "flex-end",
              color: "#222",
              fontSize: fontSize,
            }}
          >
            {text.length}/45
          </Text>
        </View>

        {/* 폰트 선택 버튼 */}
        <View
          style={{
            flexDirection: "row",
            gap: spacing,
            marginBottom: spacing * 1.8,
          }}
        >
          {fontOptions.map((font) => (
            <Pressable
              key={font.key}
              onPress={() => setSelectedFont(font.key)}
              style={{
                borderWidth: selectedFont === font.key ? 2 : 1,
                borderColor: selectedFont === font.key ? "#FF6121" : "#ccc",
                borderRadius: 6,
                paddingHorizontal: spacing / 2,
                paddingVertical: spacing / 3,
              }}
            >
              <Text
                style={{
                  fontFamily: font.key,
                  fontSize:
                    font.key === "Jinu" ? fontSize * 1.1 : fontSize * 1.2,
                }}
              >
                {font.name}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* 텍스트 입력 */}
        <TextInput
          placeholder="이야기를 작성해주세요"
          placeholderTextColor="#424242ff"
          style={{
            borderWidth: 1,
            borderColor: "#ccc",
            width: imageWidth,
            height: Math.min(width, height) * 0.09,
            paddingHorizontal: spacing / 1.5,
            borderRadius: 6,
            fontSize: selectedFont === "Jinu" ? fontSize * 1.1 : fontSize * 1.2,
            backgroundColor: "#fff",
            fontFamily: selectedFont,
          }}
          value={text}
          maxLength={45}
          onChangeText={setText}
        />

        {/* 버튼 */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: imageWidth / 1.5,
            gap: spacing * 1.2,
            marginTop: spacing * 2.7,
          }}
        >
          <Pressable
            onPress={() => router.back()}
            style={{
              flex: 1,
              backgroundColor: "#ccc",
              paddingVertical: spacing * 0.8,
              borderRadius: 6,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "white", fontSize: fontSize * 1.2 }}>
              이전
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              if (!text.trim()) {
                setModalVisible(true);
                return;
              }

              router.push({
                pathname: "/writing/preview",
                params: {
                  id,
                  text,
                  top: textPosition.top?.toString() ?? "",
                  bottom: textPosition.bottom?.toString() ?? "",
                  left: textPosition.left?.toString() ?? "",
                  right: textPosition.right?.toString() ?? "",
                  imageId: id,
                  textBoxWidth: textBoxWidth.toString(),
                  textBoxHeight: textBoxHeight.toString(),
                  font: selectedFont,
                },
              });
            }}
            style={{
              flex: 1,
              backgroundColor: "#FF6121",
              paddingVertical: spacing * 0.8,
              borderRadius: 6,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#fff", fontSize: fontSize * 1.2 }}>
              미리보기
            </Text>
          </Pressable>
        </View>
      </View>

      {/* 모달 */}
      <Modal
        transparent
        visible={modalVisible}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.5)",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <View
            style={{
              height: "15%",
              width: "40%",
              backgroundColor: "#fff",
              borderRadius: 12,
              padding: spacing,
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text style={{ fontSize: fontSize * 1.3, marginBottom: 20 }}>
              이야기를 작성해주세요
            </Text>
            <View
              style={{
                flexDirection: "row",
                width: "100%",
                justifyContent: "center",
              }}
            >
              <Pressable
                style={{
                  borderRadius: 6,
                  alignItems: "center",
                  backgroundColor: "#FF6121",
                  marginBottom: spacing / 3,
                  paddingVertical: spacing / 2,
                  paddingHorizontal: spacing * 3,
                }}
                onPress={() => setModalVisible(false)}
              >
                <Text style={{ color: "#fff", fontSize: fontSize }}>확인</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#f7f7f7",
    justifyContent: "center",
  },
});
