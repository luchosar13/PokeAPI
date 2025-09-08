import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Props = {
  message: string;
};

export default function ErrorView({ message }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.error}>{message}</Text>
      <Text style={styles.hint}>Tirá hacia abajo para reintentar</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, alignItems: "center" },
  error: { color: "#b00020", fontWeight: "600", marginBottom: 4 },
  hint: { color: "#555" },
});
