import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, ScrollView, View } from "react-native";
import {
    Appbar,
    Avatar,
    Card,
    Chip,
    Divider,
    List,
    Text,
} from "react-native-paper";
import { homeApi } from "../services/home.api";

// Định nghĩa kiểu dữ liệu chi tiết
interface ShipmentDetail {
  id: string;
  code: string;
  status_name: string;
  sender_name: string;
  receiver_name: string;
  origin: string;
  destination: string;
  weight: string;
  created_at: string;
}

const ShipmentDetailScreen = () => {
  const { id } = useLocalSearchParams(); // Lấy ID từ URL
  const router = useRouter();
  const [item, setItem] = useState<ShipmentDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await homeApi.getShipmentDetail(id as string);
        setItem(res.data);
      } catch (err) {
        Alert.alert("Lỗi", "Không thể tải thông tin chi tiết");
        router.back();
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} color="#2563eb" />;

  return (
    <View className="flex-1 bg-gray-50">
      <Appbar.Header className="bg-white">
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="Chi tiết vận đơn" />
      </Appbar.Header>

      <ScrollView className="p-4">
        {/* Thông tin chung */}
        <Card className="bg-white rounded-2xl p-2 mb-4" elevation={1}>
          <View className="items-center p-4">
            <Avatar.Icon
              size={60}
              icon="package-variant-closed"
              className="bg-blue-100"
              color="#2563eb"
            />
            <Text variant="headlineSmall" className="font-bold mt-2">
              {item?.code}
            </Text>
            <Chip className="mt-2 bg-blue-600" textStyle={{ color: "white" }}>
              {item?.status_name}
            </Chip>
          </View>

          <Divider />

          <List.Item
            title="Ngày tạo"
            description={item?.created_at}
            left={(props) => <List.Icon {...props} icon="calendar" />}
          />
          <List.Item
            title="Khối lượng"
            description={`${item?.weight} kg`}
            left={(props) => <List.Icon {...props} icon="weight-kilogram" />}
          />
        </Card>

        {/* Thông tin vận chuyển */}
        <Card className="bg-white rounded-2xl mb-6" elevation={1}>
          <Card.Title
            title="Lộ trình vận chuyển"
            titleStyle={{ fontWeight: "bold" }}
          />
          <Card.Content>
            <View className="flex-row">
              <View className="items-center mr-4">
                <Avatar.Icon
                  size={30}
                  icon="circle-outline"
                  className="bg-transparent"
                  color="blue"
                />
                <View className="w-[2px] h-10 bg-gray-200" />
                <Avatar.Icon
                  size={30}
                  icon="map-marker"
                  className="bg-transparent"
                  color="red"
                />
              </View>
              <View className="justify-between py-1">
                <View>
                  <Text className="text-gray-400 text-xs">Điểm đi</Text>
                  <Text className="font-bold">{item?.origin}</Text>
                  <Text className="text-gray-500 text-xs">
                    Người gửi: {item?.sender_name}
                  </Text>
                </View>
                <View>
                  <Text className="text-gray-400 text-xs">Điểm đến</Text>
                  <Text className="font-bold">{item?.destination}</Text>
                  <Text className="text-gray-500 text-xs">
                    Người nhận: {item?.receiver_name}
                  </Text>
                </View>
              </View>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>
    </View>
  );
};

export default ShipmentDetailScreen;
