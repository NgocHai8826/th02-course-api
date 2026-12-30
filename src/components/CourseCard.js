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
    textTransform: "capitalize",
  },
  body: {
    fontSize: 14,
    color: "#475569",
    lineHeight: 20,
  },
});
