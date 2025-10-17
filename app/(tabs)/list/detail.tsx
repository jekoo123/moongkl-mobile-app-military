// app/(tabs)/list/detail.tsx
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

interface ImageDetail {
  photoId: string;
  cloudfrontUrl: string;
  contentType: string;
  uploadDate: string;
  status: string;
  s3Key: string;
  createdAt: string;
}

export default function PhotoDetailScreen() {
  const { photoId } = useLocalSearchParams<{ photoId: string }>();
  const [imageData, setImageData] = useState<ImageDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter(); // ✅ 라우터 초기화
  const { width, height } = useWindowDimensions();

  const spacing = Math.min(width, height) * 0.03;
  const imageWidth = width * 0.9;
  const imageHeight = imageWidth / (4000 / 2250);
  const fontSize = Math.min(width, height) * 0.023;

  const logo1Aspect = 921 / 227;
  const logo2Aspect = 278 / 49;

  const logo1Width = width * 0.3;
  const logo1Height = logo1Width / logo1Aspect;
  const logo2Width = width * 0.3;
  const logo2Height = logo2Width / logo2Aspect;

  const fetchImageDetail = async () => {
    try {
      if (!photoId) return;
      setLoading(true);
      const res = await fetch(`${process.env.API_BASE_URL}/images/${photoId}`);
      if (!res.ok) throw new Error("이미지 상세 조회 실패");
      const data = await res.json();
      setImageData(data);
    } catch (err: any) {
      console.error(err);
      Alert.alert("오류", err.message || "이미지 상세 불러오기 실패");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImageDetail();
  }, [photoId]);

  if (loading || !imageData) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6121" />
        <Text style={{ marginTop: 10, color: "#444" }}>
          이미지를 불러오는 중...
        </Text>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        { paddingHorizontal: spacing / 2, paddingTop: spacing * 5.5 },
      ]}
    >
      {/* 로고 */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          width: "100%",
          alignItems: "center",
          marginBottom: spacing * 3.5,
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

      {/* 이미지 표시 */}
      <Image
        source={{ uri: imageData.cloudfrontUrl }}
        style={{
          width: imageWidth,
          height: imageHeight,
          marginBottom: spacing * 1.5,
        }}
        resizeMode="contain"
      />

      {/* 업로드 날짜 */}
      <Text
        style={{
          fontSize: fontSize,
          fontWeight: "bold",
          color: "#222",
          marginBottom: spacing * 3,
        }}
      >
        🗓 업로드일: {imageData.uploadDate}
      </Text>

      {/* 구분선 */}
      <View
        style={{
          borderBottomWidth: 0.5,
          borderBottomColor: "#6d6d6dff",
          width: imageWidth,
          marginBottom: spacing * 3,
        }}
      />

      {/* 다운로드 버튼 */}
      <View
        style={{
          flexDirection: "row",
          width: imageWidth / 3,
          marginBottom: spacing * 3,
        }}
      >
        <Pressable
          style={{
            flex: 1,
            paddingVertical: spacing * 0.8,
            borderRadius: 6,
            alignItems: "center",
            backgroundColor: "#FF6121",
          }}
          onPress={() => {
            if (photoId) {
              router.push({
                pathname: "/writing/qrCode", // ✅ 이동할 경로
                params: { photoId }, // ✅ photoId 전달
              });
            }
          }}
        >
          <Text style={{ color: "white", fontSize: fontSize * 1.2 }}>
            다운로드
          </Text>
        </Pressable>
      </View>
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
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
});
