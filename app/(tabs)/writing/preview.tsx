import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ImageBackground,
  InteractionManager,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import ViewShot from "react-native-view-shot";

export default function PreviewScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const params = useLocalSearchParams();
  const [modalVisible, setModalVisible] = useState(false);
  const [uploading, setUploading] = useState(false);

  const spacing = Math.min(width, height) * 0.03;
  const imageWidth = width * 0.9;
  const imageHeight = imageWidth / (4000 / 2250);
  const fontSize = Math.min(width, height) * 0.023;

  const text = params.text ?? "";
  const selectedFont = params.font ?? "Moongkl"; // ✅ RegisterScreen에서 전달받은 폰트 적용
  const textBoxWidth = Number(params.textBoxWidth) ?? width * 0.6;
  const textBoxHeight = Number(params.textBoxHeight) ?? 50;
  const top = params.top ? Number(params.top) : undefined;
  const bottom = params.bottom ? Number(params.bottom) : undefined;
  const left = params.left ? Number(params.left) : undefined;
  const right = params.right ? Number(params.right) : undefined;

  const imageMap: Record<string, number> = {
    "1": require("../../../assets/images/military/skin1.jpg"),
    "2": require("../../../assets/images/military/skin2.jpg"),
    "3": require("../../../assets/images/military/skin3.jpg"),
    "4": require("../../../assets/images/military/skin4.jpg"),
  };
  const imageSource = imageMap[params.imageId as string] ?? imageMap["1"];

  const logo1Aspect = 921 / 227;
  const logo2Aspect = 278 / 49;
  const logo1Width = width * 0.3;
  const logo1Height = logo1Width / logo1Aspect;
  const logo2Width = width * 0.3;
  const logo2Height = logo2Width / logo2Aspect;

  const skinRef = useRef<any>(null);

  const preUpload = async () => {
    if (!skinRef.current) return;
    try {
      const uri = await skinRef.current.capture();
      await upload(uri);
    } catch (error: any) {
      console.error("캡처 실패:", error);
    }
  };

  const upload = async (uri: string) => {
    setUploading(true);
    try {
      const extension = "jpg";

      // 업로드 URL 요청
      const uploadUrlRes = await fetch(
        `${process.env.API_BASE_URL}/upload-url?extension=${extension}`,
        { method: "POST" }
      );

      if (!uploadUrlRes.ok) throw new Error("업로드 URL 요청 실패");
      const { upload_url, image_metadata } = await uploadUrlRes.json();

      // 로컬 파일 URI → Blob 변환
      const localResponse = await fetch(uri);
      const blob = await localResponse.blob();

      // S3 업로드
      const s3Res = await fetch(upload_url, {
        method: "PUT",
        body: blob,
        headers: {
          "Content-Type": image_metadata.contentType,
        },
      });

      if (!s3Res.ok) throw new Error("S3 업로드 실패");

      Alert.alert("성공", "이미지가 업로드되었습니다.");
      router.push({
        pathname: "/writing/qrCode",
        params: { photoId: image_metadata.photoId },
      });
    } catch (err: any) {
      console.error("업로드 에러:", err);
      Alert.alert("실패", err.message || "업로드 중 오류가 발생했습니다.");
    } finally {
      setUploading(false);
    }
  };

  return (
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
            03 | 만드신 이야기를 등록하세요.
          </Text>
        </View>
      </View>

      {/* 이미지 + 글씨 */}
      <ViewShot
        ref={skinRef}
        options={{ format: "jpg", quality: 0.9 }}
        style={{
          backgroundColor: "#fff",
          width: imageWidth,
          alignItems: "center",
          justifyContent: "center", // ✅ 중앙 정렬 추가
          paddingVertical: spacing * 0.8, // ✅ 여백 약간 추가
        }}
      >
        {/* 상단 로고 두 개 */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: "100%",
            alignItems: "center",
            paddingHorizontal: spacing * 0.8,
            marginBottom: spacing * 0.7,
          }}
        >
          <Image
            source={require("../../../assets/images/military/logo1.jpg")}
            style={{
              width: width * 0.24,
              height: (width * 0.24) / (921 / 227),
              resizeMode: "contain",
            }}
          />
          <Text
            style={{
              fontSize: fontSize*1.4,
              fontWeight: "bold",
              marginRight:spacing
            }}
          >
            나의 응원메세지
          </Text>
        </View>

        {/* 본문 이미지 + 글귀 */}
        <View
          style={{
            width: "95%", // ✅ 중앙정렬 위해 고정 비율
            aspectRatio: 4000 / 2250,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ImageBackground
            source={imageSource}
            style={{
              width: "100%",
              height: "100%",
              justifyContent: "center",
              alignItems: "center",
            }}
            resizeMode="contain"
          >
            <View
              style={{
                position: "absolute",
                width: textBoxWidth,
                height: textBoxHeight,
                top,
                bottom,
                left,
                right,
                borderRadius: 6,
                padding: 10,
              }}
            >
              <Text
                style={{
                  color: "#222",
                  fontSize:
                    selectedFont === "Jinu"
                      ? fontSize * 1.7
                      : selectedFont === "Nanum"
                      ? fontSize * 1.5
                      : fontSize * 1.9,
                  fontFamily: selectedFont as string,
                }}
              >
                {text}
              </Text>
            </View>
          </ImageBackground>
        </View>

        {/* 하단 로고 */}
        <View
          style={{
            width: "100%",
            flexDirection: "row",
            justifyContent: "flex-end",
            alignItems: "flex-end",
            marginTop: spacing * 0.7,
            gap: spacing * 0.9,
            paddingHorizontal: spacing * 0.4,
            marginBottom: spacing * 0.2,
          }}
        >
          <Text
            style={{
              fontSize: fontSize*0.7,
              fontWeight: "bold",
            }}
          >
            Powered by
          </Text>
          <Image
            source={require("../../../assets/images/moongkl/monngkl_logo.jpg")}
            style={{
              width: width * 0.09,
              height: (width * 0.09) / (200 / 86),
              resizeMode: "contain",
            }}
          />
        </View>
      </ViewShot>

      {/* 구분선 */}
      <View
        style={{
          borderBottomWidth: 0.5,
          borderBottomColor: "#6d6d6dff",
          width: imageWidth,
          marginTop: spacing * 2.5,
          marginBottom: spacing * 2,
        }}
      />

      {/* 버튼 */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          width: imageWidth / 1.5,
          gap: spacing * 1.2,
        }}
      >
        <Pressable
          style={{
            flex: 1,
            paddingVertical: spacing * 0.8,
            borderRadius: 6,
            alignItems: "center",
            backgroundColor: "#ccc",
          }}
          onPress={() => router.back()}
        >
          <Text style={{ color: "white", fontSize: fontSize * 1.2 }}>이전</Text>
        </Pressable>

        <Pressable
          style={{
            flex: 1,
            paddingVertical: spacing * 0.8,
            borderRadius: 6,
            alignItems: "center",
            backgroundColor: "#FF6121",
          }}
          onPress={() => setModalVisible(true)}
        >
          <Text style={{ color: "white", fontSize: fontSize * 1.2 }}>등록</Text>
        </Pressable>
      </View>

      {/* 등록 확인 모달 */}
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
            paddingVertical: spacing * 2,
          }}
        >
          <View
            style={{
              height: "17%",
              width: "60%",
              backgroundColor: "#fff",
              borderRadius: 12,
              padding: spacing,
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text style={{ fontSize: fontSize * 1.3, marginBottom: 20 }}>
              등록하시겠습니까?
            </Text>
            <View
              style={{
                flexDirection: "row",
                width: "100%",
                justifyContent: "space-between",
                paddingHorizontal: spacing,
              }}
            >
              <Pressable
                style={{
                  borderRadius: 6,
                  alignItems: "center",
                  backgroundColor: "#ccc",
                  paddingVertical: spacing / 2,
                  paddingHorizontal: spacing * 3,
                }}
                onPress={() => setModalVisible(false)}
              >
                <Text style={{ color: "white", fontSize: fontSize * 1.2 }}>
                  취소
                </Text>
              </Pressable>

              <Pressable
                style={{
                  borderRadius: 6,
                  alignItems: "center",
                  backgroundColor: "#FF6121",
                  paddingVertical: spacing / 2,
                  paddingHorizontal: spacing * 3,
                }}
                onPress={() => {
                  setModalVisible(false);
                  InteractionManager.runAfterInteractions(() => {
                    preUpload();
                  });
                }}
              >
                <Text style={{ color: "white", fontSize: fontSize * 1.2 }}>
                  확인
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* 업로드 로딩 */}
      {uploading && (
        <Modal transparent visible animationType="fade">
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
                backgroundColor: "#fff",
                padding: spacing * 2,
                borderRadius: 12,
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontSize: fontSize * 1.2,
                  color: "#222",
                  marginBottom: spacing,
                }}
              >
                업로드 중입니다...
              </Text>
              <ActivityIndicator size="large" color="#FF6121" />
            </View>
          </View>
        </Modal>
      )}
    </View>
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
