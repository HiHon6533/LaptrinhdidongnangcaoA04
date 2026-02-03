import { api } from "../../../services/api"; // Dùng chung instance với auth

export const homeApi = {
  // Lấy danh sách vận đơn
  getShipments: (params: { search?: string; status?: string }) =>
    api.get("/shipments", { params }),

  // Lấy chi tiết vận đơn theo ID
  getShipmentDetail: (id: string | number) => api.get(`/shipments/${id}`),
};
