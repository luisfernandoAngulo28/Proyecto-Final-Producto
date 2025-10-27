import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Platform, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Product = {
  id: number;
  name: string;
  brand?: string;
  description?: string;
  price: number;
  currency: string;
  discount?: number;
  old_price?: number;
  colors?: string[];
  image?: string;
};

type Category = {
  id: number;
  name: string;
  products: Product[];
};

const API_BASE =
  Platform.OS === "android"
    ? "http://192.168.0.7:3000"
    : Platform.OS === "ios"
    ? "http://192.168.0.7:3000"
    : "http://192.168.0.7:3000";

export default function Index() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function loadCategories() {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/categories`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json: Category[] = await res.json();
      setCategories(json);
      setError(null);
    } catch (e: any) {
      console.error('Error al cargar categorías:', e);
      setError(e?.message ?? "Error desconocido");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCategories();
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F6FA" />
      <View style={styles.header}>
        <Text style={styles.title}>Tienda UNIVALLE</Text>
        <Text style={styles.subtitle}>¡Consume productos bolivianos!</Text>
      </View>
      {loading && (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#2e7d32" />
          <Text style={styles.loadingText}>Cargando productos...</Text>
        </View>
      )}
      {!loading && error && (
        <View style={styles.centered}>
          <Text style={styles.errorText}>Hubo un error: {error}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={loadCategories}>
            <Text style={styles.retryBtnText}>Reintentar</Text>
          </TouchableOpacity>
        </View>
      )}
      {!loading && !error && (
        <ScrollView>
          {categories.length === 0 && (
            <View style={styles.centered}>
              <Text style={styles.emptyText}>No hay categorías disponibles.</Text>
            </View>
          )}
          {categories.map((cat) => (
            <View key={cat.id} style={styles.categoryBlock}>
              <View style={styles.categoryHeader}>
                <View style={styles.categoryLine} />
                <Text style={styles.categoryTitle}>{cat.name.toUpperCase()}</Text>
                <View style={styles.categoryLine} />
              </View>
              {cat.products.length === 0 && (
                <Text style={styles.emptyText}>No hay productos en esta categoría.</Text>
              )}
              {cat.products.map((item) => (
                <View style={styles.card} key={item.id}>
                  {item.image && (
                    <Image source={{ uri: item.image }} style={styles.productImage} />
                  )}
                  <View style={styles.cardInfo}>
                    <Text style={styles.name}>{item.name}</Text>
                    {item.brand && <Text style={styles.brand}>{item.brand}</Text>}
                    {item.description && <Text style={styles.desc}>{item.description}</Text>}
                    <View style={styles.priceRow}>
                      <Text style={styles.price}>{item.currency} {item.price}</Text>
                      {item.old_price && (
                        <Text style={styles.oldPrice}> {item.currency} {item.old_price}</Text>
                      )}
                      {item.discount && (
                        <Text style={styles.discount}>  -{item.discount}%</Text>
                      )}
                    </View>
                    <TouchableOpacity style={styles.buyBtn} onPress={() => router.push({
                      pathname: "/product-detail",
                      params: item
                    })}>
                      <Text style={styles.buyBtnText}>Ver más</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F5F6FA",
  },
  header: {
    paddingTop: 24,
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#2e7d32",
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#555",
    marginTop: 2,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 40,
  },
  loadingText: {
    marginTop: 10,
    color: "#2e7d32",
    fontWeight: "600",
  },
  errorText: {
    color: "#b71c1c",
    fontWeight: "700",
    fontSize: 16,
    marginBottom: 10,
    textAlign: "center",
  },
  retryBtn: {
    backgroundColor: "#2e7d32",
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
  emptyText: {
    color: "#888",
    fontSize: 15,
    marginVertical: 16,
    textAlign: "center",
  },
  categoryBlock: {
    marginBottom: 32,
    marginTop: 8,
  },
  categoryHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    marginHorizontal: 10,
  },
  categoryLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#2e7d32",
    marginHorizontal: 6,
    opacity: 0.2,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#2e7d32",
    letterSpacing: 1,
    marginHorizontal: 6,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    marginBottom: 18,
    marginHorizontal: 16,
    flexDirection: "row",
    shadowColor: "#000",
    shadowRadius: 8,
    shadowOpacity: 0.08,
    elevation: 2,
    padding: 12,
    alignItems: "center",
  },
  productImage: {
    width: 110,
    height: 110,
    borderRadius: 12,
    marginRight: 14,
    backgroundColor: "#f0f0f0",
  },
  cardInfo: {
    flex: 1,
    justifyContent: "center",
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
    marginBottom: 2,
  },
  brand: {
    fontSize: 13,
    color: "#2e7d32",
    marginBottom: 2,
    fontWeight: "600",
  },
  desc: {
    fontSize: 12,
    color: "#555",
    marginBottom: 6,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  price: {
    fontSize: 17,
    fontWeight: "800",
    color: "#2e7d32",
  },
  oldPrice: {
    fontSize: 13,
    color: "#b71c1c",
    textDecorationLine: "line-through",
    marginLeft: 8,
  },
  discount: {
    fontSize: 13,
    color: "#ff9800",
    marginLeft: 8,
    fontWeight: "700",
  },
  buyBtn: {
    backgroundColor: "#2e7d32",
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 4,
    alignItems: "center",
    width: 110,
  },
  buyBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
});
