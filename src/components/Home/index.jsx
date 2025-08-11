import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import {
  Ionicons,
  MaterialIcons,
  FontAwesome,
  FontAwesome5,
  AntDesign,
} from "@expo/vector-icons";
import { Colors } from "../../constants/Colors";
import { Sizes } from "../../constants/Sizes";
import { LinearGradient } from 'expo-linear-gradient';
const { width } = Dimensions.get("window");

export default function HomeScreen({ navigation }) {
  const zodiacSigns = [
    { name: "Bạch Dương", icon: "♈", dates: "21/3 - 19/4", color: "#FF6B6B" },
    { name: "Kim Ngưu", icon: "♉", dates: "20/4 - 20/5", color: "#4ECDC4" },
    { name: "Song Tử", icon: "♊", dates: "21/5 - 20/6", color: "#45B7D1" },
    { name: "Cự Giải", icon: "♋", dates: "21/6 - 22/7", color: "#96CEB4" },
    { name: "Sư Tử", icon: "♌", dates: "23/7 - 22/8", color: "#FFEAA7" },
    { name: "Xử Nữ", icon: "♍", dates: "23/8 - 22/9", color: "#DDA0DD" },
  ];

  const quickActions = [
    {
      title: "Xem Cung",
      iconLibrary: "MaterialIcons",
      iconName: "stars",
      color: "#667eea",
    },
    {
      title: "Tính Tuổi",
      iconLibrary: "Ionicons",
      iconName: "calendar",
      color: "#764ba2",
    },
    {
      title: "Tử Vi",
      iconLibrary: "FontAwesome5",
      iconName: "magic",
      color: "#f093fb",
    },
    {
      title: "Tương Hợp",
      iconLibrary: "AntDesign",
      iconName: "heart",
      color: "#4facfe",
    },
  ];

  const renderIcon = (iconLibrary, iconName, size = 30, color = "white") => {
    switch (iconLibrary) {
      case "Ionicons":
        return <Ionicons name={iconName} size={size} color={color} />;
      case "MaterialIcons":
        return <MaterialIcons name={iconName} size={size} color={color} />;
      case "FontAwesome5":
        return <FontAwesome5 name={iconName} size={size} color={color} />;
      case "AntDesign":
        return <AntDesign name={iconName} size={size} color={color} />;
      default:
        return <Ionicons name="help" size={size} color={color} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <LinearGradient colors={["#667eea", "#764ba2"]} style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>Xin chào! 👋</Text>
            <Text style={styles.headerTitle}>AstroDay</Text>
          </View>
          <TouchableOpacity style={styles.profileButton}>
            <Text style={styles.profileIcon}>👤</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Daily Horoscope Banner */}
        <LinearGradient
          colors={["#f093fb", "#f5576c"]}
          style={styles.dailyBanner}
        >
          <Text style={styles.bannerTitle}>Tử Vi Hôm Nay</Text>
          <Text style={styles.bannerSubtitle}>Khám phá vận may của bạn</Text>
          <TouchableOpacity style={styles.bannerButton}>
            <Text style={styles.bannerButtonText}>Xem Ngay</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Khám Phá</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity key={index} style={styles.actionCard}>
                <LinearGradient
                  colors={[action.color, action.color + "80"]}
                  style={styles.actionGradient}
                >
                  {renderIcon(action.iconLibrary, action.iconName, 30, "white")}
                  <Text style={styles.actionTitle}>{action.title}</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Zodiac Signs */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>12 Cung Hoàng Đạo</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.zodiacContainer}>
              {zodiacSigns.map((sign, index) => (
                <TouchableOpacity key={index} style={styles.zodiacCard}>
                  <View
                    style={[styles.zodiacIcon, { backgroundColor: sign.color }]}
                  >
                    <Text style={styles.zodiacSymbol}>{sign.icon}</Text>
                  </View>
                  <Text style={styles.zodiacName}>{sign.name}</Text>
                  <Text style={styles.zodiacDates}>{sign.dates}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Lucky Today */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>May Mắn Hôm Nay</Text>
          <View style={styles.luckyContainer}>
            <View style={styles.luckyItem}>
              <Text style={styles.luckyLabel}>Số May Mắn</Text>
              <Text style={styles.luckyValue}>7, 14, 21</Text>
            </View>
            <View style={styles.luckyItem}>
              <Text style={styles.luckyLabel}>Màu May Mắn</Text>
              <View style={styles.colorContainer}>
                <View
                  style={[styles.colorDot, { backgroundColor: "#FF6B6B" }]}
                />
                <View
                  style={[styles.colorDot, { backgroundColor: "#4ECDC4" }]}
                />
                <View
                  style={[styles.colorDot, { backgroundColor: "#45B7D1" }]}
                />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation với Vector Icons */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home" size={24} color="#666" />
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="heart-outline" size={24} color="#666" />
          <Text style={styles.navLabel}>Wishlist</Text>
        </TouchableOpacity>

        {/* Cart Button */}
        <TouchableOpacity style={styles.cartButton}>
          <View style={styles.cartIconContainer}>
            <Ionicons name="bag" size={24} color="white" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="search" size={24} color="#666" />
          <Text style={styles.navLabel}>Search</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="settings-outline" size={24} color="#666" />
          <Text style={styles.navLabel}>Setting</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },

  // Header
  header: {
    paddingTop: 10,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greeting: {
    color: "white",
    fontSize: 16,
    opacity: 0.9,
  },
  headerTitle: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 5,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  profileIcon: {
    fontSize: 20,
  },

  scrollView: {
    flex: 1,
  },

  // Daily Banner
  dailyBanner: {
    margin: 20,
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
  },
  bannerTitle: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 5,
  },
  bannerSubtitle: {
    color: "white",
    fontSize: 16,
    opacity: 0.9,
    marginBottom: 15,
  },
  bannerButton: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  bannerButtonText: {
    color: "white",
    fontWeight: "bold",
  },

  // Sections
  section: {
    marginHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 15,
  },

  // Quick Actions
  quickActionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  actionCard: {
    width: (width - 60) / 2,
    marginBottom: 15,
    borderRadius: 15,
    overflow: "hidden",
  },
  actionGradient: {
    padding: 20,
    alignItems: "center",
  },
  actionIcon: {
    fontSize: 30,
    marginBottom: 10,
  },
  actionTitle: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },

  // Zodiac Signs
  zodiacContainer: {
    flexDirection: "row",
    paddingRight: 20,
  },
  zodiacCard: {
    alignItems: "center",
    marginRight: 15,
    width: 80,
  },
  zodiacIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  zodiacSymbol: {
    fontSize: 24,
    color: "white",
  },
  zodiacName: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#2c3e50",
    textAlign: "center",
    marginBottom: 2,
  },
  zodiacDates: {
    fontSize: 10,
    color: "#7f8c8d",
    textAlign: "center",
  },

  // Lucky Section
  luckyContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  luckyItem: {
    flex: 1,
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginHorizontal: 5,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  luckyLabel: {
    fontSize: 14,
    color: "#7f8c8d",
    marginBottom: 8,
  },
  luckyValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2c3e50",
  },
  colorContainer: {
    flexDirection: "row",
  },
  colorDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginHorizontal: 2,
  },

  // Bottom Navigation
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "white",
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderTopWidth: 1,
    borderTopColor: "#e1e8ed",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 5,
  },
  activeNavItem: {
    backgroundColor: "#f0f3ff",
    borderRadius: 10,
    marginHorizontal: 5,
  },
  navIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  navLabel: {
    fontSize: 12,
    color: "#7f8c8d",
  },
  activeNavLabel: {
    color: "#667eea",
    fontWeight: "bold",
  },
});
