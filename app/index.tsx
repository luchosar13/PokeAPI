import React from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
} from "react-native";

import usePokemons from "../hooks/usePokemons";
import SearchBar from "../components/SearchBar";
import PokemonItem from "../components/PokemonItem";
import ErrorView from "../components/ErrorView";

export default function HomeScreen() {
  const {
    loading,
    refreshing,
    error,
    filtered,
    search,
    setSearch,
    onRefresh,
    goToNext,
    goToPrev,
    hasNext,
    hasPrev,
  } = usePokemons();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PokeList</Text>
      <SearchBar value={search} onChange={setSearch} />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text style={styles.info}>Cargando pokemons...</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.name}
          renderItem={({ item, index }) => (
            <PokemonItem name={item.name} index={index} />
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={() =>
            error ? (
              <ErrorView message={error} />
            ) : (
              <Text style={styles.info}>Sin resultados</Text>
            )
          }
        />
      )}

      <View style={styles.footer}>
        <Text
          style={[styles.pageBtn, !hasPrev && styles.disabled]}
          onPress={goToPrev}
        >
          Previous
        </Text>
        <Text
          style={[styles.pageBtn, !hasNext && styles.disabled]}
          onPress={goToNext}
        >
          Next
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f7f7f8" },
  title: { fontSize: 22, fontWeight: "700", margin: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  info: { marginTop: 8, color: "#555" },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "#fff",
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  pageBtn: { color: "#007AFF", fontWeight: "600" },
  disabled: { color: "#aaa" },
});
