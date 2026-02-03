import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import {
  Appbar,
  Avatar,
  Button,
  Card,
  Chip,
  IconButton,
  Searchbar,
  Text,
} from "react-native-paper";
import { useAuthStore } from "../../../store/useAuthStore";
import { homeApi } from "../services/home.api";

// 1. Định nghĩa cấu trúc dữ liệu chuẩn
interface Shipment {
  id: number | string;
  code: string;
  description: string;
  status: string;
  status_name: string;
}

const HomeScreen = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("Tất cả");
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(false);

  const filters = ["Tất cả", "Chờ hàng", "Đang giao", "Đã giao"];

  // 2. Hàm trả về màu sắc nhận diện thương hiệu
  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "#10b981"; // Emerald Green
      case "shipping":
        return "#3b82f6"; // Royal Blue
      case "pending":
        return "#f59e0b"; // Amber
      default:
        return "#9ca3af"; // Gray
    }
  };

  const fetchShipments = async () => {
    try {
      setLoading(true);
      const statusMap: any = {
        "Chờ hàng": "pending",
        "Đang giao": "shipping",
        "Đã giao": "delivered",
      };
      const params = {
        search: searchQuery,
        status: statusMap[activeFilter] || undefined,
      };
      const res = await homeApi.getShipments(params);
      setShipments(res.data);
    } catch (err) {
      console.log("Lỗi tải dữ liệu:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      fetchShipments();
    }, 500);
    return () => clearTimeout(handler);
  }, [searchQuery, activeFilter]);

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  // 3. Render Item: Tối ưu điều hướng đến app/(main)/shipment/[id].tsx
  const renderItem = ({ item }: { item: Shipment }) => (
    <TouchableOpacity
      onPress={() => router.push(`/shipment/${item.id}` as any)}
      activeOpacity={0.7}
    >
      <Card
        className="mb-4 bg-white rounded-3xl mx-4 overflow-hidden border border-gray-100"
        elevation={0}
      >
        <View className="flex-row items-center p-5">
          <View
            style={{ backgroundColor: `${getStatusColor(item.status)}15` }}
            className="p-3 rounded-2xl"
          >
            <Avatar.Icon
              size={40}
              icon="package-variant-closed"
              className="bg-transparent"
              color={getStatusColor(item.status)}
            />
          </View>

          <View className="flex-1 ml-4">
            <Text variant="titleMedium" className="font-bold text-gray-900">
              {item.code}
            </Text>
            <Text
              variant="bodySmall"
              className="text-gray-400"
              numberOfLines={1}
            >
              {item.description || "Kiện hàng Shop HoaiNam"}
            </Text>

            <View className="flex-row mt-2">
              <View
                style={{ backgroundColor: getStatusColor(item.status) }}
                className="px-3 py-1 rounded-full"
              >
                <Text className="text-white text-[10px] font-bold uppercase">
                  {item.status_name}
                </Text>
              </View>
            </View>
          </View>

          <IconButton icon="chevron-right" iconColor="#d1d5db" size={24} />
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-white">
      {/* HEADER */}
      <Appbar.Header
        className="bg-white border-b border-gray-50"
        style={{ elevation: 0 }}
      >
        <Appbar.Content
          title="Shop HoaiNam"
          titleStyle={{ fontWeight: "900", color: "#1e1b4b", fontSize: 22 }}
        />
        <Appbar.Action
          icon="bell-badge-outline"
          iconColor="#1e1b4b"
          onPress={() => {}}
        />
        <Appbar.Action
          icon="account-circle-outline"
          iconColor="#1e1b4b"
          onPress={() => router.push("/profile" as any)}
        />
      </Appbar.Header>

      {/* SEARCH & FILTERS */}
      <View className="bg-white px-4 pb-5 pt-2">
        <Searchbar
          placeholder="Tìm đơn hàng của bạn..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          className="bg-gray-50 rounded-2xl"
          elevation={0}
          inputStyle={{ fontSize: 14 }}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mt-5 flex-row"
        >
          {filters.map((f) => (
            <Chip
              key={f}
              selected={activeFilter === f}
              onPress={() => setActiveFilter(f)}
              className="mr-2"
              showSelectedCheck={false}
              selectedColor="#fff"
              style={{
                backgroundColor: activeFilter === f ? "#1e1b4b" : "#f8fafc",
                borderRadius: 12,
              }}
              textStyle={{
                fontSize: 13,
                color: activeFilter === f ? "#fff" : "#64748b",
                fontWeight: activeFilter === f ? "bold" : "500",
              }}
            >
              {f}
            </Chip>
          ))}
        </ScrollView>
      </View>

      {/* SHIPMENT LIST */}
      <FlatList
        data={shipments}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        className="bg-gray-50 pt-4"
        ListHeaderComponent={() => (
          <View className="px-4 pb-6">
            <TouchableOpacity
              onPress={() => router.push("/profile" as any)}
              className="flex-row items-center bg-indigo-900 p-5 rounded-3xl shadow-xl"
            >
              <Avatar.Image
                size={50}
                source={{
                  uri: user?.avatar || "https://via.placeholder.com/150",
                }}
              />
              <View className="ml-4 flex-1">
                <Text className="text-indigo-200 text-[10px] font-bold uppercase tracking-widest">
                  Chủ cửa hàng
                </Text>
                <Text variant="titleLarge" className="font-bold text-white">
                  {user?.name}
                </Text>
              </View>
              <IconButton icon="arrow-right" iconColor="#fff" size={20} />
            </TouchableOpacity>

            <View className="flex-row justify-between items-center mt-8">
              <Text variant="titleMedium" className="font-black text-gray-900">
                Vận đơn mới nhất
              </Text>
              <Text className="text-indigo-600 font-bold text-xs bg-indigo-50 px-3 py-1 rounded-lg">
                {shipments.length} Đơn hàng
              </Text>
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <View className="items-center mt-20 px-10">
            {loading ? (
              <ActivityIndicator color="#4338ca" size="large" />
            ) : (
              <View className="items-center">
                <Avatar.Icon
                  size={100}
                  icon="package-variant-closed"
                  style={{ backgroundColor: "#f1f5f9" }}
                  color="#cbd5e1"
                />
                <Text className="text-gray-400 mt-6 text-center font-medium">
                  Rất tiếc, Shop HoaiNam không tìm thấy đơn hàng nào.
                </Text>
              </View>
            )}
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 140 }}
      />

      {/* LOGOUT BUTTON */}
      <View className="absolute bottom-8 left-6 right-6">
        <Button
          mode="contained"
          onPress={handleLogout}
          icon="logout-variant"
          buttonColor="#f1f5f9"
          textColor="#ef4444"
          className="rounded-2xl py-2 shadow-sm border border-red-50"
          labelStyle={{ fontWeight: "bold" }}
        >
          Thoát tài khoản
        </Button>
      </View>
    </View>
  );
};

export default HomeScreen;
