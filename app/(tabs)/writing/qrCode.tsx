import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import QRCode from "react-native-qrcode-svg";

export default function QRCodeScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();

  // PreviewScreen에서 전달받은 photoId
  const { photoId } = useLocalSearchParams<{ photoId: string }>();

  if (!photoId) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>photoId가 전달되지 않았습니다.</Text>
        <TouchableOpacity style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>돌아가기</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 🔴 기존: `/download/${photoId}`
  // 🔴 변경: `/download-page/${photoId}`  (중간 안내 페이지)
  const qrValue = `${process.env.API_BASE_URL}/download/${photoId}`;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>이미지 다운로드 QR</Text>

      <View style={styles.qrContainer}>
        <QRCode value={qrValue} size={width * 0.7} />
      </View>

      <Text style={styles.description}>
        휴대폰으로 QR 코드를 스캔하면{"\n"}이미지를 다운로드할 수 있습니다.
      </Text>

      <Text style={{...styles.description, color:"#FF6121"}}>
        아이폰의 경우 파일{" "}
        <Ionicons name="arrow-forward" size={16} color="red" /> 다운로드에서
        확인하세요
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.replace("/writing")}
      >
        <Text style={styles.buttonText}>돌아가기</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FF6121",
    marginBottom: 30,
  },
  qrContainer: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  description: {
    textAlign: "center",
    marginTop: 24,
    fontSize: 16,
    color: "#333",
    lineHeight: 22,
  },
  button: {
    marginTop: 40,
    backgroundColor: "#FF6121",
    paddingHorizontal: 40,
    paddingVertical: 14,
    borderRadius: 6,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  error: {
    color: "#ff4444",
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
  },
});
