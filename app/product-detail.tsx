import { useLocalSearchParams } from "expo-router";
import { Image, ScrollView, StyleSheet, Text } from "react-native";

export default function ProductDetail() {
  const params = useLocalSearchParams();
  const product = params;

  return (
    <ScrollView style={styles.container}>
      {product.image && (
        <Image source={{ uri: product.image as string }} style={styles.image} />
      )}
      <Text style={styles.name}>{product.name}</Text>
      {product.brand && <Text style={styles.brand}>{product.brand}</Text>}
      {product.description && <Text style={styles.desc}>{product.description}</Text>}
      <Text style={styles.price}>{product.currency} {product.price}</Text>
      {product.old_price && (
        <Text style={styles.oldPrice}>Antes: {product.currency} {product.old_price}</Text>
      )}
      {product.discount && (
        <Text style={styles.discount}>Descuento: {product.discount}%</Text>
      )}
      {Array.isArray(product.colors) && product.colors.length > 0 && (
        <Text style={styles.colors}>Colores: {product.colors.join(", ")}</Text>
      )}
      {/* Puedes agregar más detalles aquí */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6FA",
    padding: 18,
  },
  image: {
    width: "100%",
    height: 260,
    borderRadius: 18,
    marginBottom: 18,
    backgroundColor: "#f0f0f0",
  },
  name: {
    fontSize: 24,
    fontWeight: "800",
    color: "#2e7d32",
    marginBottom: 6,
  },
  brand: {
    fontSize: 16,
    color: "#555",
    marginBottom: 4,
    fontWeight: "600",
  },
  desc: {
    fontSize: 15,
    color: "#333",
    marginBottom: 10,
  },
  price: {
    fontSize: 22,
    fontWeight: "800",
    color: "#2e7d32",
    marginBottom: 4,
  },
  oldPrice: {
    fontSize: 15,
    color: "#b71c1c",
    textDecorationLine: "line-through",
    marginBottom: 4,
  },
  discount: {
    fontSize: 15,
    color: "#ff9800",
    marginBottom: 4,
    fontWeight: "700",
  },
  colors: {
    fontSize: 14,
    color: "#555",
    marginBottom: 8,
  },
});
