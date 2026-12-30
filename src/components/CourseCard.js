import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function CourseCard({ course }) {
  return (
    <View style={styles.card}>
      <Text style={styles.badge}>Học liệu #{course.id}</Text>
      <Text style={styles.title}>{course.title}</Text>
      <Text style={styles.body} numberOfLines={3}>
        {course.body}
      </Text>
      {course.viTitle ? (
        <View style={styles.viBox}>
          <Text style={styles.viTitle}>VN: {course.viTitle}</Text>
          <Text style={styles.viBody} numberOfLines={2}>
            {course.viBody}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  badge: {
    fontSize: 12,
    fontWeight: "600",
    color: "#2563eb",
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 6,
  },
  body: {
    fontSize: 14,
    color: "#334155",
    lineHeight: 20,
  },
  viBox: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
  },
  viTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#475569",
    marginBottom: 2,
  },
  viBody: {
    fontSize: 12,
    color: "#64748b",
    lineHeight: 18,
  },
});
