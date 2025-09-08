import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Props = {
  name: string;
  index: number;
};

export default function PokemonItem({ name, index }: Props) {
  return (
    <View style={styles.item}>
      <Text style={styles.index}>{index + 1}.</Text>
      <Text style={styles.name}>{name.charAt(0).toUpperCase() + name.slice(1)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#eee",
    backgroundColor: "#fff",
  },
  index: { width: 36, color: "#666" },
  name: { fontSize: 16, fontWeight: "500" },
});
