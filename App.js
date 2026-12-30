import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { fetchCourses } from "./src/api/coursesApi";
import CourseCard from "./src/components/CourseCard";

export default function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");

  const isFetchingRef = useRef(false);

  const loadCourses = useCallback(async () => {
    if (isFetchingRef.current) return;
    isFetchingRef.current = true;
    setLoading(true);
    setError("");
    try {
      const data = await fetchCourses();
      setCourses(data);
    } catch (err) {
      setError(
        err && err.message
          ? `Không thể tải danh sách học liệu (${err.message}). Vui lòng kiểm tra kết nối mạng và thử lại.`
          : "Không thể kết nối tới máy chủ. Vui lòng kiểm tra mạng và bấm Tải lại."
      );
    } finally {
      isFetchingRef.current = false;
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const filteredCourses = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.body.toLowerCase().includes(q) ||
        (item.viTitle && item.viTitle.toLowerCase().includes(q)) ||
        (item.viBody && item.viBody.toLowerCase().includes(q))
    );
  }, [courses, keyword]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <View style={styles.topBar}>
          <View>
            <Text style={styles.heading}>Danh sách học liệu</Text>
            <Text style={styles.subtext}>
              Hiển thị {filteredCourses.length}/{courses.length} mục từ REST API
            </Text>
          </View>
          <Pressable
            style={({ pressed }) => [
              styles.reloadBtn,
              loading && styles.reloadBtnDisabled,
              pressed && !loading && styles.reloadBtnPressed,
            ]}
            onPress={loadCourses}
            disabled={loading}
            accessibilityRole="button"
          >
            <Text style={styles.reloadBtnText}>
              {loading ? "Đang tải..." : "Tải lại"}
            </Text>
          </Pressable>
        </View>

        <TextInput
          style={styles.searchInput}
          value={keyword}
          onChangeText={setKeyword}
          placeholder="Tìm theo tiêu đề hoặc mô tả..."
          placeholderTextColor="#94a3b8"
        />

        {loading && (
          <View style={styles.centerBox}>
            <ActivityIndicator size="large" color="#2563eb" />
            <Text style={styles.statusText}>Đang tải dữ liệu từ API...</Text>
          </View>
        )}

        {!loading && error ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorTitle}>Lỗi kết nối</Text>
            <Text style={styles.errorText}>{error}</Text>
            <Pressable style={styles.retryBtn} onPress={loadCourses}>
              <Text style={styles.reloadBtnText}>Thử tải lại</Text>
            </Pressable>
          </View>
        ) : null}

        {!loading && !error && (
          <FlatList
            data={filteredCourses}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <CourseCard course={item} />}
            contentContainerStyle={
              filteredCourses.length === 0 ? styles.emptyContainer : styles.listContent
            }
            ListEmptyComponent={
              <View style={styles.emptyBox}>
                <Text style={styles.emptyText}>Không có kết quả</Text>
              </View>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0f172a",
  },
  subtext: {
    fontSize: 13,
    color: "#64748b",
    marginTop: 2,
  },
  reloadBtn: {
    backgroundColor: "#2563eb",
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  reloadBtnPressed: {
    backgroundColor: "#1d4ed8",
  },
  reloadBtnDisabled: {
    opacity: 0.6,
  },
  reloadBtnText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
  searchInput: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#0f172a",
    marginBottom: 12,
  },
  centerBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  statusText: {
    fontSize: 14,
    color: "#475569",
  },
  errorBox: {
    backgroundColor: "#fef2f2",
    borderWidth: 1,
    borderColor: "#fecaca",
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#991b1b",
    marginBottom: 6,
  },
  errorText: {
    fontSize: 14,
    color: "#b91c1c",
    marginBottom: 12,
    lineHeight: 20,
  },
  retryBtn: {
    alignSelf: "flex-start",
    backgroundColor: "#dc2626",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: "center",
  },
  emptyBox: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 24,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#475569",
  },
});
