package com.example.backend.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.*;

@RestController
@RequestMapping("/api/auth") // Đặt là /api/auth để khớp với đường dẫn Frontend đang gọi
@CrossOrigin
public class ShipmentController {

    // Đây là nơi xử lý cho chức năng Tìm kiếm và Lọc trên trang chủ
    @GetMapping("/shipments")
    public ResponseEntity<?> getShipments(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status) {

        // Giả lập dữ liệu (Mock data) để bạn test Frontend trước
        List<Map<String, Object>> shipments = new ArrayList<>();

        Map<String, Object> item1 = new HashMap<>();
        item1.put("id", 1);
        item1.put("code", "VN12345");
        item1.put("description", "Quần áo thời trang");
        item1.put("status", "shipping");
        item1.put("status_name", "Đang giao");
        shipments.add(item1);

        // Logic lọc dữ liệu cơ bản nếu cần test ngay
        // (Sau này bạn sẽ thay thế bằng logic gọi xuống Database/Service)

        return ResponseEntity.ok(shipments);
    }

    // Đây là nơi xử lý cho chức năng Xem chi tiết sản phẩm
    @GetMapping("/shipments/{id}")
    public ResponseEntity<?> getShipmentDetail(@PathVariable String id) {
        Map<String, Object> detail = new HashMap<>();
        detail.put("id", id);
        detail.put("code", "VN12345");
        detail.put("status_name", "Đang giao");
        detail.put("origin", "TP. Hồ Chí Minh");
        detail.put("destination", "Bà Rịa - Vũng Tàu");
        detail.put("sender_name", "Shop HoaiNam");
        detail.put("receiver_name", "Khách hàng A");

        return ResponseEntity.ok(detail);
    }
}