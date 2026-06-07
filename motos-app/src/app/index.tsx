import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  StatusBar,
} from "react-native";

import { useBikes } from '../hooks/useBikes';

interface Bike {
  id: number;
  foto: string;
  marca: string;
  modelo: string;
  color: string;
}

export default function Index() {
  const { data, loading, error, retry } = useBikes();

  const renderItem = ({ item }: { item: Bike }) => (
    <View style={styles.card}>
      {/* Imagen de la moto */}
      <Image source={{ uri: item.foto }} style={styles.image} />

      {/* Información principal */}
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <View style={styles.infoContainer}>
            <Text style={styles.brand}>{item.marca}</Text>
            <Text style={styles.model}>{item.modelo}</Text>
          </View>

          {/* Etiqueta de color */}
          <View style={styles.colorBadge}>
            <Text style={styles.colorText}>{item.color}</Text>
          </View>
        </View>
      </View>
    </View>
  );

  /**
   * Estado de carga.
   */
  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />
        <ActivityIndicator size="large" color="#f97316" />
      </View>
    );
  }

  /**
   * Estado de error.
   */
  if (error) {
    return (
      <View style={styles.centerContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />

        <Text style={styles.errorText}>
          No fue posible cargar las motos.
        </Text>

        <TouchableOpacity style={styles.retryButton} onPress={retry}>
          <Text style={styles.retryButtonText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />

      {/* Lista vertical de motos */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0a",
  },

  listContent: {
    padding: 16,
  },

  centerContainer: {
    flex: 1,
    backgroundColor: "#0a0a0a",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  card: {
    backgroundColor: "#171717",
    borderRadius: 18,
    marginBottom: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#262626",
  },

  image: {
    width: "100%",
    height: 220,
    resizeMode: "cover",
  },

  content: {
    padding: 16,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  infoContainer: {
    flex: 1,
    marginRight: 12,
  },

  brand: {
    fontSize: 22,
    fontWeight: "700",
    color: "#ffffff",
  },

  model: {
    marginTop: 4,
    fontSize: 15,
    color: "#a3a3a3",
  },

  colorBadge: {
    backgroundColor: "#f97316",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },

  colorText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "600",
  },

  errorText: {
    color: "#ffffff",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },

  retryButton: {
    backgroundColor: "#f97316",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },

  retryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 15,
  },
});