// app/(tabs)/photo/gallery.tsx
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

interface ImageItem {
  cloudfrontUrl: string;
  photoId: string;
  contentType: string;
  uploadDate: string;
  status: string;
  s3Key: string;
  createdAt: string;
}

interface ImageResponse {
  items: ImageItem[];
  last_key: string | null;
}

export default function PhotoGalleryScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  const numColumns = 2;
  const spacing = 16;
  const imageSize = (width - spacing * (numColumns + 1)) / numColumns;
  const fontSize = Math.min(width, height) * 0.023;

  const logo1Aspect = 921 / 227;
  const logo2Aspect = 278 / 49;
  const logo1Width = width * 0.3;
  const logo1Height = logo1Width / logo1Aspect;
  const logo2Width = width * 0.3;
  const logo2Height = logo2Width / logo2Aspect;

  const [images, setImages] = useState<ImageItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [lastKey, setLastKey] = useState<string | null>(null);

  // 랜덤 섞기 함수
  const shuffleArray = (array: ImageItem[]) => {
    return array
      .map((a) => ({ sort: Math.random(), value: a }))
      .sort((a, b) => a.sort - b.sort)
      .map((a) => a.value);
  };

  // 이미지 가져오기 (lastKey 기반)
  const fetchImages = useCallback(
    async (isRefreshing = false, key: string | null = null) => {
      try {
        if (loading) return;
        if (!hasMore && !isRefreshing) return;
        setLoading(true);

        // lastKey가 null이면 파라미터 제외
        const url = key
          ? `${process.env.API_BASE_URL}/images?size=20&last_key=${key}`
          : `${process.env.API_BASE_URL}/images?size=20`;

        const res = await fetch(url);
        if (!res.ok) throw new Error("이미지 조회 실패");

        const data: ImageResponse = await res.json();
        const newItems = data.items || [];

        // 다음 요청용 lastKey 저장
        setLastKey(data.last_key);
        if (data.last_key === null) setHasMore(false);

        // 최신순 정렬 후 4개 고정 + 나머지 랜덤 섞기
        const sorted = [...newItems].sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        const top4 = sorted.slice(0, 4);
        const rest = shuffleArray(sorted.slice(4));
        const mixed = [...top4, ...rest];

        setImages((prev) => {
          if (isRefreshing) return mixed; // 새로고침이면 교체
          return [...prev, ...mixed]; // 추가 로드면 이어붙이기
        });
      } catch (err: any) {
        console.error(err);
        Alert.alert("오류", err.message || "이미지 불러오기 실패");
      } finally {
        setLoading(false);
        if (isRefreshing) setRefreshing(false);
      }
    },
    [loading, hasMore]
  );

  // 첫 로딩
  useEffect(() => {
    fetchImages(true, null);
  }, []);

  // 새로고침
  const onRefresh = async () => {
    setRefreshing(true);
    setHasMore(true);
    setLastKey(null);
    await fetchImages(true, null);
  };

  // 스크롤 끝 도달 시 다음 페이지 불러오기
  const loadMore = async () => {
    if (!loading && hasMore && lastKey) {
      await fetchImages(false, lastKey);
    }
  };

  const renderItem = ({ item }: { item: ImageItem }) => (
    <TouchableOpacity
      onPress={() =>
        router.push({
          pathname: "/list/detail",
          params: { photoId: item.photoId },
        })
      }
      style={{ margin: spacing / 2 }}
    >
      <Image
        source={{ uri: item.cloudfrontUrl }}
        style={{
          width: imageSize,
          height: imageSize / (1440 / 1080),
        }}
        resizeMode="contain"
      />
    </TouchableOpacity>
  );

  return (
    <View
      style={[
        styles.container,
        { paddingHorizontal: spacing / 2, paddingTop: spacing * 4 },
      ]}
    >
      {/* 로고 영역 */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          width: "100%",
          alignItems: "center",
          marginBottom: spacing,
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

      {/* 안내문 */}
      <View
        style={{
          backgroundColor: "#fff",
          borderRadius: 12,
          alignItems: "center",
          justifyContent: "center",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.15,
          shadowRadius: 4,
          elevation: 5,
          width: width * 0.9,
          paddingVertical: spacing,
          marginBottom: spacing,
        }}
      >
        <Text
          style={{
            textAlign: "center",
            fontSize: fontSize,
            color: "#222",
          }}
        >
          이곳에서 &apos;뭉클Here&apos;로 전하신{" "}
          <Text style={{ color: "#FF6121" }}>응원메세지</Text>
          입니다{"\n"}
          응원해주신 모든 분들께 감사드립니다
        </Text>
      </View>

      {/* 이미지 리스트 */}
      <FlatList
        data={images}
        keyExtractor={(item) => item.photoId}
        renderItem={renderItem}
        numColumns={numColumns}
        contentContainerStyle={{
          padding: spacing / 2,
          alignItems: "center",
        }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading && hasMore ? (
            <ActivityIndicator
              size="large"
              color="#FF6121"
              style={{ marginVertical: 20 }}
            />
          ) : null
        }
      />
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
});
